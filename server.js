import express from 'express';
import { createServer } from 'node:http';
import { join as pathJoin } from 'node:path';
import { Server } from 'socket.io';
import { randomInt, randomUUID } from 'node:crypto';

const app = express();
// Nur die Startseite freigeben: server.js und package.json bleiben privat.
app.get('/', (_req, res) => res.sendFile(pathJoin(process.cwd(), 'index.html')));
app.use(express.static('public'));
const http = createServer(app);
const io = new Server(http);
const rooms = new Map();
const clamp = (value, limit = 160) => String(value ?? '').trim().slice(0, limit);

function state(room, id) {
  return {
    code: room.code,
    host: room.host === id,
    phase: room.phase,
    round: room.round,
    players: [...room.players.values()].map(p => ({
      id: p.id, name: p.name, online: p.online, active: room.active.includes(p.id)
    })),
    active: room.active.length,
    settings: room.settings,
    submitted: room.questions.size,
    question: room.current?.text || null,
    number: room.index + 1,
    total: room.queue.length,
    deadline: room.deadline,
    voted: room.votes.size,
    hasVoted: room.votes.has(id),
    hasSubmitted: room.questions.has(id),
    results: room.phase === 'result' ? room.results : null,
    tie: room.tie,
    choice: room.rpsChoices.has(id),
    rpsPlayers: room.rpsPlayers,
    roundNumber: room.rpsRound,
    rpsReveal: room.phase === 'rpsresult' ? room.rpsReveal : [],
    rpsWinners: room.phase === 'rpsresult' ? room.rpsWinners : []
  };
}
function broadcast(room) {
  for (const [id, player] of room.players) {
    if (player.socket) io.to(player.socket).emit('state', state(room, id));
  }
}
function fail(callback, message) { callback?.({ error: message }); }
function stop(room) {
  clearTimeout(room.timer);
  room.timer = null;
  room.deadline = null;
}
function schedule(room, seconds, callback) {
  stop(room);
  room.deadline = Date.now() + seconds * 1000;
  room.timer = setTimeout(callback, seconds * 1000);
}
function startVote(room) {
  room.phase = 'vote';
  room.votes.clear();
  schedule(room, room.settings.seconds, () => finishVote(room));
  broadcast(room);
}
function finishVote(room) {
  if (!['vote', 'tievote'].includes(room.phase)) return;
  const counts = new Map(room.candidates.map(id => [id, 0]));
  for (const target of room.votes.values()) {
    if (counts.has(target)) counts.set(target, counts.get(target) + 1);
  }
  if (!counts.size) { resetToLobby(room); broadcast(room); return; }
  const highest = Math.max(...counts.values());
  room.results = [...counts].map(([id, votes]) => ({
    id, name: room.players.get(id)?.name || 'Spieler', votes
  })).sort((a, b) => b.votes - a.votes);
  room.tie = [...counts].filter(([, amount]) => amount === highest).map(([id]) => id);
  room.phase = 'result';
  stop(room);
  broadcast(room);
}
function beginTie(room) {
  if (room.tie.length <= 1) return;
  if (room.tie.length <= 3) {
    room.rpsPlayers = [...room.tie];
    room.rpsRound = 1;
    startRps(room);
  } else if (room.tieVotes >= 2) {
    // Keine Endlosschleife bei vier oder mehr gleichen Stimmen.
    room.tie = [room.tie[randomInt(0, room.tie.length)]];
    room.phase = 'resolved';
    broadcast(room);
  } else {
    room.tieVotes++;
    room.phase = 'tievote';
    room.candidates = [...room.tie];
    room.votes.clear();
    schedule(room, room.settings.seconds, () => finishVote(room));
    broadcast(room);
  }
}
function startRps(room) {
  room.phase = 'rps';
  room.rpsChoices.clear();
  schedule(room, 10, () => finishRps(room));
  broadcast(room);
}
function finishRps(room) {
  if (room.phase !== 'rps') return;
  stop(room);
  const entries = room.rpsPlayers.map(id => ({
    id, name: room.players.get(id)?.name || 'Spieler', move: room.rpsChoices.get(id) || null
  }));
  const moves = [...new Set(entries.map(x => x.move).filter(Boolean))];
  let winners = [];
  if (moves.length === 2) {
    const beats = { stein: 'schere', schere: 'papier', papier: 'stein' };
    const winning = moves.find(m => beats[m] === moves.find(n => n !== m));
    winners = entries.filter(x => x.move === winning).map(x => x.id);
  }
  room.rpsReveal = entries;
  room.rpsWinners = winners;
  room.phase = 'rpsresult';
  broadcast(room);
}
function resetToLobby(room) {
  stop(room);
  room.phase = 'lobby';
  room.round++;
  room.questions.clear();
  room.queue = [];
  room.current = null;
  room.active = [];
  room.index = 0;
  room.votes.clear();
  room.tie = [];
  room.results = null;
  room.rpsPlayers = [];
  room.rpsChoices.clear();
}
function nextQuestion(room) {
  room.index++;
  room.tie = [];
  room.results = null;
  room.tieVotes = 0;
  room.candidates = [...room.active];
  if (room.index < room.queue.length) {
    room.current = room.queue[room.index];
    startVote(room);
  } else {
    resetToLobby(room);
    broadcast(room);
  }
}
function startQuestions(room) {
  room.queue = [...room.questions.values()]
    .map(text => ({ text, order: Math.random() }))
    .sort((a, b) => a.order - b.order);
  room.index = 0;
  room.tieVotes = 0;
  room.current = room.queue[0];
  room.candidates = [...room.active];
  startVote(room);
}
function attach(socket, room, player) {
  // Bei erneutem Verbinden nur die jüngste Verbindung akzeptieren.
  if (player.socket && player.socket !== socket.id) {
    const old = io.sockets.sockets.get(player.socket);
    if (old) { old.leave(room.code); old.data = {}; }
  }
  player.socket = socket.id;
  player.online = true;
  socket.join(room.code);
  socket.data = { room: room.code, id: player.id };
}
function removePlayer(socket, room, id) {
  const player = room.players.get(id);
  if (!player) return;
  const wasActive = room.active.includes(id);
  room.players.delete(id);
  room.active = room.active.filter(x => x !== id);
  room.questions.delete(id);
  room.votes.delete(id);
  room.candidates = room.candidates.filter(x => x !== id);
  // Stimmen für jemanden, der gegangen ist, freigeben: Betroffene dürfen neu wählen.
  for (const [voter, target] of room.votes) if (target === id) room.votes.delete(voter);
  room.tie = room.tie.filter(x => x !== id);
  room.rpsPlayers = room.rpsPlayers.filter(x => x !== id);
  room.rpsWinners = room.rpsWinners.filter(x => x !== id);
  room.rpsChoices.delete(id);
  if (room.host === id) {
    room.host = [...room.players.values()].find(x => x.online)?.id
      || room.players.keys().next().value || null;
  }
  socket.leave(room.code);
  socket.data = {};
  if (room.players.size === 0) {
    stop(room);
    rooms.delete(room.code);
    return;
  }
  if (!wasActive) { broadcast(room); return; }
  if (room.active.length < 2) { resetToLobby(room); broadcast(room); return; }
  if (room.phase === 'submit') {
    if (room.questions.size === room.active.length) startQuestions(room);
    else broadcast(room);
  } else if (['vote', 'tievote'].includes(room.phase)) {
    if (room.candidates.length < 2) {
      stop(room);
      room.tie = [...room.candidates];
      room.phase = 'resolved';
      broadcast(room);
    } else if (room.votes.size === room.active.length) finishVote(room);
    else broadcast(room);
  } else if (['rps', 'rpsresult'].includes(room.phase)) {
    if (room.rpsPlayers.length === 1) {
      stop(room);
      room.tie = [...room.rpsPlayers];
      room.phase = 'resolved';
      broadcast(room);
    } else if (room.phase === 'rps' && room.rpsChoices.size === room.rpsPlayers.length) finishRps(room);
    else broadcast(room);
  } else broadcast(room);
}

io.on('connection', socket => {
  socket.on('join', (data = {}, callback) => {
    const name = clamp(data.name, 24);
    let code = clamp(data.code, 6).toUpperCase();
    if (!name) return fail(callback, 'Bitte einen Namen eingeben.');
    let room;
    if (data.create) {
      do { code = String(randomInt(100000, 1000000)); } while (rooms.has(code));
      room = {
        code, host: null, players: new Map(), phase: 'lobby', round: 1,
        active: [], questions: new Map(), queue: [], current: null, index: 0,
        votes: new Map(), candidates: [], results: null, tie: [], tieVotes: 0,
        rpsPlayers: [], rpsChoices: new Map(), rpsRound: 0,
        rpsReveal: [], rpsWinners: [], deadline: null, timer: null,
        settings: { seconds: 30 }
      };
      rooms.set(code, room);
    } else room = rooms.get(code);
    if (!room) return fail(callback, 'Raum nicht gefunden oder bereits geschlossen.');
    let player = data.token ? room.players.get(data.token) : null;
    if (!player) {
      if (room.players.size >= 10) return fail(callback, 'Dieser Raum ist voll (maximal 10).');
      player = { id: randomUUID(), name, online: true, socket: null };
      room.players.set(player.id, player);
    }
    if (data.create) room.host = player.id;
    attach(socket, room, player);
    callback?.({ ok: true, code, token: player.id, name: player.name });
    broadcast(room);
  });
  function action(event, callback) {
    socket.on(event, (data = {}, ack) => {
      const room = rooms.get(socket.data.room);
      const id = socket.data.id;
      if (!room || room.players.get(id)?.socket !== socket.id)
        return fail(ack, 'Nicht verbunden.');
      try { callback(room, id, data); ack?.({ ok: true }); broadcast(room); }
      catch (error) { fail(ack, error.message); }
    });
  }
  action('settings', (room, id, data) => {
    if (id !== room.host) throw Error('Nur der Gastgeber kann Einstellungen ändern.');
    if (![15, 30, 45, 60, 90].includes(Number(data.seconds))) throw Error('Ungültige Zeit.');
    room.settings.seconds = Number(data.seconds);
  });
  action('start', (room, id) => {
    if (id !== room.host) throw Error('Nur der Gastgeber kann starten.');
    if (room.phase !== 'lobby') throw Error('Runde läuft bereits.');
    room.active = [...room.players.values()].filter(p => p.online).map(p => p.id);
    if (room.active.length < 2) throw Error('Mindestens zwei verbundene Spieler nötig.');
    room.questions.clear();
    room.phase = 'submit';
  });
  action('submit', (room, id, data) => {
    if (room.phase !== 'submit' || !room.active.includes(id))
      throw Error('Fragenabgabe nicht möglich.');
    const question = clamp(data.text, 180);
    if (question.length < 5) throw Error('Bitte mindestens fünf Zeichen eingeben.');
    room.questions.set(id, question);
    if (room.questions.size === room.active.length) startQuestions(room);
  });
  action('vote', (room, id, data) => {
    if (!['vote', 'tievote'].includes(room.phase) || !room.active.includes(id))
      throw Error('Abstimmung nicht offen.');
    if (room.votes.has(id)) throw Error('Du hast schon abgestimmt.');
    if (!room.candidates.includes(data.target)) throw Error('Ungültige Auswahl.');
    room.votes.set(id, data.target);
    if (room.votes.size === room.active.length) finishVote(room);
  });
  action('finish', (room, id) => {
    if (id !== room.host) throw Error('Nur Gastgeber.');
    if (['vote', 'tievote'].includes(room.phase)) finishVote(room);
  });
  action('next', (room, id) => {
    if (id !== room.host) throw Error('Nur Gastgeber.');
    if (room.phase === 'result') {
      if (room.tie.length > 1) beginTie(room);
      else nextQuestion(room);
    } else if (room.phase === 'rpsresult') {
      if (room.rpsWinners.length === 1) {
        room.tie = room.rpsWinners;
        room.phase = 'resolved';
      } else {
        room.rpsPlayers = room.rpsWinners.length ? room.rpsWinners : room.rpsPlayers;
        room.rpsRound++;
        startRps(room);
      }
    } else if (room.phase === 'resolved') nextQuestion(room);
    else throw Error('Gerade nicht möglich.');
  });
  action('rps', (room, id, data) => {
    if (room.phase !== 'rps' || !room.rpsPlayers.includes(id))
      throw Error('Du spielst gerade nicht mit.');
    if (room.rpsChoices.has(id)) throw Error('Bereits gewählt.');
    if (!['stein', 'schere', 'papier'].includes(data.move)) throw Error('Ungültiges Zeichen.');
    room.rpsChoices.set(id, data.move);
    if (room.rpsChoices.size === room.rpsPlayers.length) finishRps(room);
  });
  socket.on('leave', (_data = {}, ack) => {
    const room = rooms.get(socket.data.room);
    const id = socket.data.id;
    if (!room || room.players.get(id)?.socket !== socket.id)
      return fail(ack, 'Nicht verbunden.');
    removePlayer(socket, room, id);
    ack?.({ ok: true });
  });
  socket.on('closeRoom', (_data = {}, ack) => {
    const room = rooms.get(socket.data.room);
    if (!room || room.host !== socket.data.id)
      return fail(ack, 'Nur der Gastgeber darf den Raum schließen.');
    stop(room);
    rooms.delete(room.code);
    for (const player of room.players.values()) {
      const client = player.socket && io.sockets.sockets.get(player.socket);
      if (client) { client.leave(room.code); client.data = {}; client.emit('roomClosed'); }
    }
    ack?.({ ok: true });
  });
  socket.on('disconnect', () => {
    const room = rooms.get(socket.data.room);
    const player = room?.players.get(socket.data.id);
    if (player && player.socket === socket.id) {
      player.online = false;
      player.socket = null;
      broadcast(room);
    }
  });
});
http.listen(process.env.PORT || 3000,
  () => console.log('Mitternachtswahl läuft auf Port ' + (process.env.PORT || 3000)));
