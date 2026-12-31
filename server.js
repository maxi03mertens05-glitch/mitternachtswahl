import './deck.js';
function connected(g){return [...g.players.values()].filter(p=>p.online)}
function live25(g){return connected(g).filter(p=>g.active.includes(p.id))}
function event25(g){Party.surprise(g,live25(g))}
function endPoll(g){
 if(g.phase!=='ballot')return
 g.chosen=Party.elect(g.mixQueue,[...g.poll.values()])
 prepareRound(g,false,true)
}
function between(g,go){
 if(!g.settings.bonus||live25(g).length<2||Math.random()>=.15)return go()
 const phase=g.phase
 g.resume25=()=>{g.phase=phase;go()}
 fight(g)
}
function fight(g){
 if(live25(g).length<2)return prepareRound(g)
 stop(g);g.phase='battle';g.effect=null
 g.duel={...Party.duel(g,live25(g)),bonus:!!g.resume25,no:g.duelNo}
 broadcast(g)
}
function publicDuel(g,id){
 const d=g.duel
 return d.loser||d.tie?d:{...d,scores:{},sent:Object.hasOwn(d.scores,id),count:Object.keys(d.scores).length}
}
function afterFight(g){
 const go=g.resume25
 g.resume25=null;g.duel=null
 if(go)go()
 else if(++g.duelNo>Party.count(g))prepareRound(g)
 else fight(g)
 broadcast(g)
}

function avatarOf(data){
 const sizes=[6,6,8,4,5,4,5,6,4,8]
 return sizes.map((n,i)=>Array.isArray(data)&&Number.isInteger(data[i])&&data[i]>=0&&data[i]<n?data[i]:randomInt(0,n))
}
function totals(room){return room.stats??={questions:0,votes:0,draws:0,players:{}}}
function tally(room,id,key,n=1){
 const name=room.players.get(id)?.name
 if(!name||!n)return
 const p=totals(room).players[id]??={name,avatar:room.players.get(id).avatar}
 p[key]=(p[key]||0)+n
}
function nextTod(room){
 const pid=room.todQueue.find(id=>room.players.get(id)?.online)
 if(!pid)return prepareRound(room)
 room.todQueue.splice(room.todQueue.indexOf(pid),1)
 room.match26=null;event25(room);room.tod={pid,number:Party.count(room)-room.todQueue.length,card:null,turn:randomUUID(),age:['hot','all18','warm'].includes(room.settings.cat)?room.settings.cat:'mix'}
 room.phase='tod'
}
function deal(room){
  if(room.mode==='duel'){room.duelNo=1;return fight(room)}
  if(Party.special(room))return startQuestions(room)
  if(room.mode==='tod'){room.todQueue=Party.turns(room,[...room.active]);return nextTod(room)}
  if(room.settings.source!=='auto'){room.phase='submit';return}
  const cards=Decks.draw(room.mode,room.settings.cat,['chaos','roulette'].includes(room.mode)?12:Party.count(room),room.bag??={},room.starPrefs)
  startQuestions(room,cards)
}
import express from 'express';
import { createServer } from 'node:http';
import { join as pathJoin } from 'node:path';
import { Server } from 'socket.io';
import { randomInt, randomUUID } from 'node:crypto';
import QRCode from 'qrcode';

const Cards31=(()=>{
const standard=['two','four','wild','reverse','skip']
const all=[...standard,'shield','swap','storm','mirror','spy']
const cardMode=m=>m==='farben'||m==='rang'
function check(v,msg='Dieser Zug ist nicht möglich.'){if(!v)throw Error(msg)}
function configure(g,id,d){
 check(g.phase==='lobby'&&g.host===id&&cardMode(g.mode))
 if(g.mode==='farben'){
  if(d&&Object.hasOwn(d,'startCards')){
   check([5,7,10,15].includes(d.startCards),'Wähle 5, 7, 10 oder 15 Startkarten.')
   g.settings.startCards=d.startCards
   return
  }
  check(['standard','all','custom'].includes(d.preset))
  if(d.preset==='custom')check(Array.isArray(d.cards)&&d.cards.length<=all.length&&d.cards.every(k=>all.includes(k)))
  g.settings.colors31={preset:d.preset,cards:d.preset==='custom'?[...new Set(d.cards)]:d.preset==='all'?all:standard}
 }else{
  check([0,32,52].includes(d.size))
  g.settings.size31=d.size
 }
}
function shuffle(a){
 for(let i=a.length-1;i>0;i--){let j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const ids=g=>[...g.players.values()].filter(p=>p.online).map(p=>p.id)
function next(t,id){return t.seats[(t.seats.indexOf(id)+t.dir+t.seats.length)%t.seats.length]}
function order(t,id){let p=id;return t.seats.map(()=>p=next(t,p))}
const name=(g,id)=>g.players.get(id).name
function strongest(a,n){return [...a].sort((a,b)=>b.v-a.v).slice(0,n)}
function dealCards(g,previous=[]){
 const seats=ids(g),n=seats.length,rank=g.mode==='rang'
 check(n>=(rank?3:2),'Noch zu wenige Personen online.')
 const t={seats,dir:1,turn:seats[randomInt(n)],hands:Object.fromEntries(seats.map(i=>[i,[]])),deck:[],pile:[],passed:[],places:[],roles:{},trade:[],debt:0,rev:randomUUID(),note:'Die Karten sind verteilt.'}
 let serial=0
 function add(c,v){t.deck.push({c,v,i:serial++})}
 if(rank){
  t.size=g.settings.size31|| (n<=4?32:52)
  for(let c=0;c<4;c++)for(let v=t.size===32?7:2;v<=14;v++)add(c,v)
  shuffle(t.deck)
  let at=randomInt(n)
  while(t.deck.length)t.hands[seats[at++%n]].push(t.deck.pop())
  if(previous.length===n&&previous.every(p=>seats.includes(p))){
   const a=previous[0],z=previous.at(-1)
   t.turn=z;t.roles[a]='Präsident';t.roles[z]='Arschloch'
   t.trade.push({a,z,n:2})
   if(n>=5){
    const b=previous[1],y=previous.at(-2)
    t.roles[b]='Vizepräsident';t.roles[y]='Vize-Arschloch'
    t.trade.push({a:b,z:y,n:1})
   }
   t.note='Kartentausch vor dem ersten Stich'
  }else if(previous.length)t.note='Neue Besetzung · Wir starten ohne Rollen.'
 }else{
  const actions=g.settings.colors31?.cards||standard
  for(let c=0;c<4;c++){
   for(let v=0;v<=9;v++){add(c,v);add(c,v)}
   for(const k of actions){
    add(['wild','four','shield','mirror'].includes(k)?-1:c,k)
    if(['skip','two','reverse'].includes(k))add(c,k)
   }
  }
  const handSize=g.settings.startCards??7
  // Ganze Sätze erhalten die Häufigkeit der gewählten Aktionen.
  const pack=t.deck.slice()
  while(t.deck.length<n*handSize+1+Math.max(12,2*n)){
   for(const {c,v} of pack)add(c,v)
  }
  shuffle(t.deck)
  t.pile=t.deck.splice(t.deck.findIndex(x=>typeof x.v==='number'),1)
  t.color=t.pile[0].c
  for(const p of seats)t.hands[p]=t.deck.splice(0,handSize)
 }
 g.active=seats.slice();g.phase='cards';g.table=t
}
function view(g,id){
 const t=g.table
 if(!t)return null
 const {seats,dir,turn,passed,places,roles,debt,color,rev,note,size}=t
 return {seats,dir,turn,passed,places,roles,debt,color,rev,note,size,
  counts:Object.fromEntries(seats.map(i=>[i,t.hands[i].length])),
  hand:t.hands[id]||[],top:g.mode==='rang'?t.pile:t.pile.slice(-1),
  trade:t.trade.map(({a,z,n})=>({a,z,n}))}
}
function end(g){g.phase='cardsEnd';g.table.turn=null;g.table.debt=0}
function take(t,i,n){
 let got=0
 while(got<n){
  if(!t.deck.length)t.deck=shuffle(t.pile.splice(0,t.pile.length-1))
  if(!t.deck.length)break
  t.hands[i].push(t.deck.pop());got++
 }
 return got
}
function picked(h,d){
 check(Array.isArray(d.ids)&&d.ids.length>=1&&d.ids.length<=4)
 const a=h.filter(x=>d.ids.includes(x.i))
 check(a.length===d.ids.length)
 return a
}
const without=(h,a)=>h.filter(x=>!a.includes(x))
function ranks(g,t,id,d){
 const h=t.hands[id],who=name(g,id)
 if(t.trade.length){
  const pair=t.trade.find(p=>p.a===id)
  check(pair&&d.cmd==='give')
  const a=picked(h,d),z=t.hands[pair.z],b=strongest(z,pair.n)
  check(a.length===pair.n)
  t.hands[id]=without(h,a).concat(b);t.hands[pair.z]=without(z,b).concat(a)
  t.trade=t.trade.filter(x=>x!==pair)
  if(!t.trade.length)t.note='Karten getauscht. Das Arschloch beginnt.'
  return
 }
 check(t.turn===id)
 if(d.cmd==='pass'){
  check(t.pile.length);t.passed.push(id);t.note=who+' passt.'
 }else{
  check(d.cmd==='play')
  const a=picked(h,d),v=a[0].v
  check(a.every(c=>c.v===v),'Wähle nur Karten mit demselben Wert.')
  if(t.pile.length){
   check(a.length===t.pile.length,'Die Anzahl muss übereinstimmen.')
   check(v>t.pile[0].v||(v===t.pile[0].v&&t.roles[id]==='Arschloch'),'Du musst höher legen.')
  }
  t.hands[id]=without(h,a);t.pile=a;t.lead=id;t.note=who+' legt '+a.length+' Karte(n).'
  if(!t.hands[id].length)t.places.push(id)
  if(t.places.length===t.seats.length-1){
   t.places.push(t.seats.find(p=>t.hands[p].length));end(g);return
  }
 }
 const alive=p=>t.hands[p].length>0
 t.turn=order(t,id).find(p=>alive(p)&&!t.passed.includes(p)&&p!==t.lead)
 if(t.turn==null){
  t.turn=alive(t.lead)?t.lead:order(t,t.lead).find(alive)
  t.passed=[];t.pile=[];t.note+=' Neuer Stich für '+name(g,t.turn)+'.'
 }
}
function colors(g,t,id,d){
 check(t.turn===id)
 const h=t.hands[id],who=name(g,id),to=next(t,id)
 if(d.cmd==='draw'){
  const n=take(t,id,t.debt||1)
  t.note=who+(n?' zieht '+n+'.':' setzt aus. Der Stapel ist leer.')
  t.debt=0;t.turn=to
  t.empty=n?0:(t.empty||0)+1
  if(t.empty>=t.seats.length){t.note='Stapel leer · Die kleinste Hand gewinnt.';t.places=[...t.seats].sort((a,b)=>t.hands[a].length-t.hands[b].length);end(g)}
  return
 }
 check(d.cmd==='play')
 const a=picked(h,d),x=a[0],k=x.v,def=['shield','mirror'].includes(k)
 if(t.debt)check(def&&a.length===1,'Nur Schild oder Spiegel können das Ziehen abwehren.')
 else check(x.c===-1||x.c===t.color||k===t.pile.at(-1).v,'Farbe oder Wert muss passen.')
 check(a.length===1,'Pro Zug ist nur eine Karte erlaubt.')
 check(k!=='four'||h.length>1,'Eine +4 darf nicht deine letzte Karte sein.')
 if(x.c===-1)check([0,1,2,3].includes(d.color),'Wähle eine Farbe.')
 if(['spy','swap'].includes(k))check(t.seats.includes(d.target)&&d.target!==id,'Wähle eine andere Person.')
 t.empty=0;t.hands[id]=without(h,a);t.pile.push(...a)
 t.color=x.c===-1?d.color:a.at(-1).c
 t.note=who+' spielt aus.'
 t.turn=to
 if(!t.hands[id].length){t.places=[id];end(g);return}
 if(k==='shield'){t.debt=0;t.note=who+' spielt Schutzschild.'}
 if(k==='mirror'){t.dir*=-1;t.turn=next(t,id);t.note=who+' spiegelt die Richtung.'}
 if(k==='two'||k==='four')t.debt=k==='two'?2:4
 if(k==='skip'){t.turn=next(t,to);t.note=name(g,to)+' setzt aus.'}
 if(k==='reverse'){t.dir*=-1;t.turn=next(t,id)}
 if(k==='swap'){
  ;[t.hands[id],t.hands[d.target]]=[t.hands[d.target],t.hands[id]]
  t.note=who+' tauscht mit '+name(g,d.target)+'.'
 }
 if(k==='storm'){
  const old=t.hands;t.hands={}
  for(let i=0;i<t.seats.length;i++)t.hands[t.seats[(i+1)%t.seats.length]]=old[t.seats[i]]
  t.note='Tornado · Alle Hände wandern im Uhrzeigersinn.'
 }
 if(k==='spy'){
  t.note=who+' spielt Spion.'
  return {name:name(g,d.target),cards:t.hands[d.target]}
 }
}
function move(g,id,d){
 const t=g.table
 check(t&&d&&t.rev===d.rev,'Dieser Zug ist schon vorbei.')
 if(g.phase==='cardsEnd'&&d.cmd==='again'){
  check(g.host===id);dealCards(g,t.places);g.round++;return
 }
 check(g.phase==='cards'&&t.seats.includes(id))
 const peek=g.mode==='rang'?ranks(g,t,id,d):colors(g,t,id,d)
 t.rev=randomUUID()
 return peek
}

return {cardMode,configure,view,dealCards,move}})()
const app = express();
app.set('trust proxy', 1);
// QR-Code enthält denselben Beitrittslink wie der Kopieren-Button.
app.get('/qr/:code.svg', async (req, res) => {
  const code = String(req.params.code || '');
  if (!/^\d{6}$/.test(code)) return res.status(400).send('Ungültiger Raumcode');
  if (!rooms.has(code)) return res.status(404).send('Raum nicht vorhanden');
  const url = `${req.protocol}://${req.get('host')}/?room=${code}`;
  try {
    const svg = await QRCode.toString(url, {
      type: 'svg', margin: 2, width: 256,
      color: { dark: '#1b1b35', light: '#ffffff' }
    });
    res.set('Cache-Control', 'no-store').type('image/svg+xml').send(svg);
  } catch (e) {
    res.status(500).send('QR-Code nicht verfügbar');
  }
});
// Nur die Startseite freigeben: server.js und package.json bleiben privat.
app.get('/', (_req, res) => res.sendFile(pathJoin(process.cwd(), 'index.html')));
// Pass-and-play: eigenständige Offline-Seite, ohne Socket.IO oder Serverzustand.
for(const file of ['finger.html','kit.js','deck.js','pwa.js','icon-180.png','icon-192.png','icon-512.png'])app.get('/'+file,(_req,res)=>res.sendFile(pathJoin(process.cwd(),file)));
app.get('/offline.html', (_req, res) => res.sendFile(pathJoin(process.cwd(), 'offline.html')));
app.get('/tabu.html', (_req, res) => res.sendFile(pathJoin(process.cwd(), 'tabu.html')));
app.get('/app.webmanifest',(_req,res)=>res.type('application/manifest+json').set('Cache-Control','no-cache').sendFile(pathJoin(process.cwd(),'app.webmanifest')));
app.get('/sw.js', (_req, res) => res.type('application/javascript').set('Cache-Control','no-store').sendFile(pathJoin(process.cwd(), 'sw.js')));
// Keine Serverdateien öffentlich ausliefern.
const http = createServer(app);
const io = new Server(http);
const rooms = new Map();
const clamp = (value, limit = 160) => String(value ?? '').trim().slice(0, limit);
// Schicksalsrad: eigenständiges Spiel, keine vorherigen Fragen oder Challenges nötig.
const FATE_FIELDS = Object.freeze([
  'Du bist dran', 'Alle außer dir', 'Freilos',
  'Wähle einen Mitspieler', 'Mini-Challenge', 'Noch mal drehen'
]);

function state(room, id) {
  return {
    table:Cards31.view(room,id),match26:['tod','chaosPrize','fateResult'].includes(room.phase)?room.match26:null,
    effect:room.effect,neverResult:room.phase==='result'?room.neverResult:null,
    ballot:room.phase==='ballot'?{options:room.mixQueue,voted:room.poll.has(id),count:room.poll.size}:null,
    duel:room.phase==='battle'?publicDuel(room,id):null,
    tod:room.phase==='tod'?room.tod:null,
    code: room.code,
    host: room.host === id,
    phase: room.phase,
    round: room.round,
    mode: room.mode,
    nextMode: room.nextMode, mixing:!!room.mixing, upcoming:room.mixing?room.upcoming:null, stats:room.stats||null,
    players: [...room.players.values()].map(p => ({
      id: p.id, name: p.name, avatar:p.avatar, online: p.online, active: room.active.includes(p.id)
    })),
    active: room.active.length,
    settings: room.settings,
    rpsDuration: room.rpsDuration,
    submitted: room.questions.size,
    question: room.current?.text || null,
    options: room.mode === 'majority' ? room.current?.options || null : null,
    majorityResults: room.phase === 'result' && room.mode === 'majority' ? room.majorityResults : null,
    number: room.index + 1,
    total: room.queue.length,
    deadline: room.phase==='chaosPlay'?null:room.deadline, serverTime:Date.now(),
    voted: room.votes.size,
    hasVoted: room.votes.has(id),
    hasSubmitted: room.questions.has(id),
    canSkipOffline: room.phase === 'submit' && id === room.host &&
      room.active.some(pid => !room.players.get(pid)?.online && !room.questions.has(pid)),
    offlineActive: room.active.filter(pid => !room.players.get(pid)?.online).length,
    waitingCount: room.active.filter(pid => !room.questions.has(pid)).length,
    results: room.phase === 'result' ? room.results : null,
    tie: room.tie,
    choice: room.rpsChoices.has(id),
    rpsReady: room.phase === 'rps' ? [...room.rpsChoices.keys()] : [],
    rpsPlayers: room.rpsPlayers,
    roundNumber: room.rpsRound,
    rpsReveal: room.phase === 'rpsresult' ? room.rpsReveal : [],
    rpsWinners: room.phase === 'rpsresult' ? room.rpsWinners : [],
    rpsLosers: room.phase === 'rpsresult' ? room.rpsLosers : [],
    rpsTarget: ['rpsresult', 'resolved'].includes(room.phase) ? room.rpsTarget : null,
    rpsOriginal: room.rpsOriginal,
    resolution: room.phase === 'resolved' ? room.resolution : null,
    rpsLot: room.phase === 'rpsresult' ? Boolean(room.rpsLot) : false,
    // Countdown-Chaos: serverseitige Zeit, Zugbesitzer und Challenge-Pool.
    chaosHolder: room.chaosHolder,
    chaosHolderName: room.players.get(room.chaosHolder)?.name || null,
    chaosLoserName: room.chaosLoserName, loserID:room.chaosLoserName?room.loserID:null,
    chaosRound: room.chaosRound,
    chaosTotal: room.chaosTotal,
    chaosRemaining: room.turnsLeft??0,
    chaosPasses: room.chaosPasses,
    chaosStartedAt: room.phase==='chaosPlay'?room.chaosStartedAt:null,
    chaosWheelItems: ['chaosWheel','chaosPrize'].includes(room.phase) ? room.chaosWheelItems : [],
    chaosWheelIndex: ['chaosWheel','chaosPrize'].includes(room.phase) ? room.chaosWheelIndex : -1,
    chaosWheelAt: room.chaosWheelAt,
    chaosTask: room.phase === 'chaosPrize' ? room.chaosTask : null,
    chaosCanPass: room.phase === 'chaosPlay' && room.chaosHolder === id,
    // Risiko-Roulette: Nur sichere Felder werden vor dem Treffer aufgedeckt.
    rouletteBoard: room.rouletteBoard,
    rouletteOpened: room.rouletteOpened,
    rouletteLast: room.rouletteLast,
    roulettePicker: room.roulettePicker,
    roulettePickerName: room.players.get(room.roulettePicker)?.name || null,
    rouletteCanPick: room.phase === 'roulettePick' && room.roulettePicker === id,
    rouletteSize:room.rouletteSize, rouletteRemaining: (room.rouletteSize||0) - room.rouletteOpened.length,
    fateItems: [...fieldsFor(room)], standardFields:room.fateItems,
    fatePlayerId: room.fatePlayer,
    fatePlayerName: room.players.get(room.fatePlayer)?.name || null,
    fateTurn: room.fateTurns + 1,
    fateSelectedIndex: room.phase === 'fateSpin' || room.phase === 'fateResult' ? room.fateSelectedIndex : -1,
    fateSpinAt: room.fateSpinAt,
    fateOutcome: room.phase === 'fateResult' ? room.fateOutcome : null,
    fateTarget: room.phase === 'fateResult' ? room.fateTarget : null,
    fateCanChoose: room.phase === 'fateResult' && fieldsFor(room)[room.fateSelectedIndex] === 'Wähle einen Mitspieler' && !room.fateTarget && (id === room.fatePlayer || id === room.host),
    fateNeedChoice: room.phase === 'fateResult' && fieldsFor(room)[room.fateSelectedIndex] === 'Wähle einen Mitspieler' && !room.fateTarget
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
  clearTimeout(room.chaosPassTimer);
  room.chaosPassTimer = null;
  room.deadline = null;
}
function schedule(room, seconds, callback) {
  stop(room);
  room.deadline = Date.now() + seconds * 1000;
  room.timer = setTimeout(callback, seconds * 1000);
}
function startVote(room) {
  event25(room);room.phase = 'vote';
  room.votes.clear();
  schedule(room, room.settings.seconds, () => finishVote(room));
  broadcast(room);
}
function finishVote(room) {
  if (!['vote', 'tievote'].includes(room.phase)) return;
  if(room.mode==='never'){
    room.neverResult=Party.answers(room,room.active.map(id=>room.players.get(id)),room.votes)
    totals(room).questions++;totals(room).votes+=room.neverResult.A.n+room.neverResult.B.n
    room.votes.clear();room.phase='result';stop(room);broadcast(room);return
  }
  if (room.mode === 'majority') {
    // Erst bei Ende der Abstimmung Namen und Entscheidungen offenlegen.
    const sides = { A: [], B: [] };
    for (const [voter, selection] of room.votes) {
      if (room.active.includes(voter) && sides[selection]) {
        sides[selection].push({ id: voter, name: room.players.get(voter)?.name || 'Spieler' });
      }
    }
    const a = sides.A.length, b = sides.B.length;
    totals(room).questions++;totals(room).votes+=a+b
    if(a!==b)for(const p of a<b?sides.A:sides.B)tally(room,p.id,'minority')
    room.majorityResults = {
      A: { votes: a, players: sides.A },
      B: { votes: b, players: sides.B },
      winner: a === b ? null : a > b ? 'A' : 'B',
      abstained: room.active.filter(id => !room.votes.get(id)).map(id => room.players.get(id)?.name || 'Spieler')
    };
    room.results = null;
    room.tie = [];
    room.phase = 'result';
    stop(room);
    broadcast(room);
    return;
  }
  const counts = new Map(room.candidates.map(id => [id, 0]));
  for (const [voter,target] of room.votes) {
    if (counts.has(target)) counts.set(target, counts.get(target) + (room.effect?.double&&room.effect.id===voter?2:1));
  }
  if(room.effect?.shield&&counts.has(room.effect.id))counts.set(room.effect.id,Math.max(0,counts.get(room.effect.id)-1))
  if (!counts.size) { prepareRound(room); return; }
  totals(room).questions++
  for(const [pid,n] of counts){totals(room).votes+=n;tally(room,pid,'selected',n)}
  const highest = Math.max(...counts.values());
  room.results = [...counts].map(([id, votes]) => ({
    id, name: room.players.get(id)?.name || 'Spieler', votes
  })).sort((a, b) => b.votes - a.votes);
  room.tie = !highest?[]:[...counts].filter(([, amount]) => amount === highest).map(([id]) => id);
  room.phase = 'result';
  stop(room);
  broadcast(room);
}
function beginTie(room) {
  if (room.tie.length <= 1) return;
  if (room.tie.length <= 3) {
    room.rpsPlayers = [...room.tie];
    room.rpsOriginal = [...room.tie];
    room.resolution = 'rps';
    room.rpsRound = 1;
    startRps(room);
  } else if (room.tieVotes >= 2) {
    // Keine Endlosschleife bei vier oder mehr gleichen Stimmen.
    room.rpsOriginal = [...room.tie];
    room.tie = [room.tie[randomInt(0, room.tie.length)]];
    room.resolution = 'lot';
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
  room.rpsDuration = room.settings.rpsSeconds;
  room.rpsChoices.clear();
  room.rpsReveal = [];
  room.rpsWinners = [];
  room.rpsLosers = [];
  room.rpsTarget = null;
  room.rpsLot = false;
  schedule(room, room.rpsDuration, () => finishRps(room));
  broadcast(room);
}
function finishRps(room) {
  if (room.phase !== 'rps') return;
  stop(room);
  // Nach Ablauf der eingestellten Duellzeit erhalten fehlende Eingaben ein zufälliges Zeichen.
  // Das wird in der Aufdeckung sichtbar gekennzeichnet.
  const signs = ['stein', 'schere', 'papier'];
  const entries = room.rpsPlayers.map(id => ({
    id, name: room.players.get(id)?.name || 'Spieler',
    move: room.rpsChoices.get(id) || signs[randomInt(0, 3)],
    automatic: !room.rpsChoices.has(id)
  }));
  const moves = [...new Set(entries.map(x => x.move))];
  let safe = [], defeated = [];
  if (moves.length === 2) {
    const beats = { stein: 'schere', schere: 'papier', papier: 'stein' };
    const winningSign = moves.find(m => beats[m] === moves.find(n => n !== m));
    safe = entries.filter(x => x.move === winningSign).map(x => x.id);
    defeated = entries.filter(x => x.move !== winningSign).map(x => x.id);
  }
  room.rpsReveal = entries;
  room.rpsWinners = safe;
  room.rpsLosers = defeated;
  // Entscheidend ist ausdrücklich der VERLIERER, nicht der Gewinner.
  room.rpsTarget = defeated.length === 1 ? defeated[0] : null;
  // Keine Endlosschleife: nach vier Durchgängen trifft das Los die
  // verbleibenden Kandidaten (bei zwei Verlierern nur diese beiden).
  if (!room.rpsTarget && room.rpsRound >= 4) {
    const pool = defeated.length ? defeated : room.rpsPlayers;
    room.rpsTarget = pool[randomInt(0, pool.length)];
    room.rpsLot = true;
  }
  room.phase = 'rpsresult';
  broadcast(room);
}
// Countdown-Chaos: Der Server bestimmt den Verlierer und das ausgewählte Glücksrad-Feld.
// Die Handys animieren lediglich den bereits festgelegten Spin.
function pickChaosHolder(room, except = null) {
  const online = room.active.filter(id => room.players.get(id)?.online && id !== except);
  if (!online.length) return null;
  return online[randomInt(0, online.length)];
}
function scheduleChaosPass(room) {
  clearTimeout(room.chaosPassTimer);
  room.chaosPassTimer = null;
  if (room.phase !== 'chaosPlay') return;
  room.chaosPassTimer = setTimeout(() => {
    if (room.phase !== 'chaosPlay') return;
    passChaos(room, true);
  }, 1800); // Kein Spieler kann die Runde durch Nichtstun anhalten.
}
function passChaos(room, automatic = false) {
  if (room.phase !== 'chaosPlay') return;
  const next = pickChaosHolder(room, room.chaosHolder);
  if (!next) {
    scheduleChaosPass(room); // Warten, bis mindestens eine andere Person wieder online ist.
    return;
  }
  room.chaosHolder = next;
  room.chaosPasses++;
  room.chaosLastPassAt = Date.now();
  room.chaosAutoPass = automatic;
  scheduleChaosPass(room);
  broadcast(room);
}
function beginChaos(room) {
  if (!room.turnsLeft) { prepareRound(room); return; }
  stop(room);
  event25(room);room.chaosRound++;
  room.chaosHolder = pickChaosHolder(room);
  if (!room.chaosHolder) { prepareRound(room); return; }
  room.chaosPasses = 0;
  room.chaosAutoPass = false;
  room.chaosStartedAt = null;
  room.chaosLoserName = null;
  room.chaosTask = null;
  room.chaosWheelItems = [];
  room.chaosWheelIndex = -1;
  room.chaosWheelAt = null;
  room.phase = 'chaosAnnounce';
  schedule(room, 3, () => {
    if (room.phase !== 'chaosAnnounce') return;
    room.phase = 'chaosPlay';
    room.chaosLastPassAt = 0;
    // Draw once per live turn. Only the server knows when to stop.
    room.chaosStartedAt = Date.now();
    schedule(room, randomInt(3000,12001)/1000, () => finishChaos(room));
    scheduleChaosPass(room);
    broadcast(room);
  });
  broadcast(room);
}
function finishChaos(room) {
  if (room.phase !== 'chaosPlay') return;
  const holder = room.players.get(room.chaosHolder);
  // Bei Offline-Ausfall nicht versehentlich einen abwesenden Spieler bestrafen.
  if (!holder?.online) room.chaosHolder = pickChaosHolder(room) || room.chaosHolder;
  room.loserID=room.chaosHolder;tally(room,room.loserID,"chaos");room.chaosLoserName = room.players.get(room.chaosHolder)?.name || 'Spieler';
  room.phase = 'chaosReveal';
  schedule(room, 2000 / 1000, () => startChaosWheel(room));
  broadcast(room);
}
function startChaosWheel(room) {
  if (room.phase !== 'chaosReveal') return;
  if(Party.special(room)){
    room.fatePlayer=room.loserID
    room.phase='fateReady'
    return startFateSpin(room)
  }
  room.phase = 'chaosWheel';
  room.chaosWheelItems = Decks.wheel(room.chaosPool,room.mode,room.settings,room.drawnTasks,room.bag??={},room.starPrefs);
  room.chaosWheelIndex = Party.winner(room.chaosWheelItems,room.drawnTasks,n=>randomInt(0,n));
  room.chaosTask = room.chaosWheelItems[room.chaosWheelIndex];
  room.chaosWheelAt = Date.now();
  schedule(room, 5.2, () => {
    if (room.phase !== 'chaosWheel') return;
    totals(room).draws++;tally(room,room.loserID,"spins");room.phase = 'chaosPrize';room.match26=Party.match(room.chaosTask,room.loserID,live25(room));
    room.drawnTasks.push(room.chaosTask);
    room.chaosPool=room.chaosWheelItems.filter(t=>t!==room.chaosTask);
    room.turnsLeft--;
    stop(room);
    broadcast(room);
  });
  broadcast(room);
}
// Risiko-Roulette: Sechs verdeckte Felder, genau eine zufällige Niete.
// Die Nietenposition bleibt ausschließlich auf dem Server.
function nextRoulettePlayer(room) {
  for (let n = 0; n < room.active.length; n++) {
    const index = room.rouletteNextIndex % room.active.length;
    room.rouletteNextIndex = (index + 1) % room.active.length;
    const id = room.active[index];
    if (room.players.get(id)?.online) return id;
  }
  return null;
}
function startRouletteTurn(room) {
  if (!['rouletteSafe','roulettePick'].includes(room.phase)) return;
  if (!room.roulettePicker || !room.players.get(room.roulettePicker)?.online)
    room.roulettePicker = nextRoulettePlayer(room);
  room.phase = 'roulettePick';
  // 15 Sekunden pro Wahl; wenn jemand nicht reagiert, wählt der Server zufällig.
  schedule(room, 15, () => {
    if (room.phase !== 'roulettePick') return;
    if (!room.roulettePicker || !room.players.get(room.roulettePicker)?.online) {
      room.roulettePicker = nextRoulettePlayer(room);
      if (!room.roulettePicker) {
        schedule(room, 3, () => startRouletteTurn(room));
        broadcast(room);
        return;
      }
    }
    const available = Array.from({length:room.rouletteSize}, (_, i) => i)
      .filter(i => !room.rouletteOpened.includes(i));
    if (available.length) chooseRoulette(room, room.roulettePicker, available[randomInt(0, available.length)], true);
  });
  broadcast(room);
}
function beginRouletteBoard(room) {
  if (!room.turnsLeft) { prepareRound(room); return; }
  stop(room);
  event25(room);room.rouletteBoard++;
  room.rouletteSize=Party.tiles(room.active.length);room.rouletteNiete = randomInt(0, room.rouletteSize);
  room.rouletteOpened = [];
  room.rouletteLast = null;
  room.roulettePicker = nextRoulettePlayer(room);
  room.chaosLoserName = null;
  room.chaosTask = null;
  room.chaosWheelItems = [];
  room.chaosWheelAt = null;
  room.chaosWheelIndex = -1;
  room.phase = 'roulettePick';
  startRouletteTurn(room);
}
function chooseRoulette(room, id, index, automatic = false) {
  if (room.phase !== 'roulettePick') throw Error('Gerade kann kein Feld gewählt werden.');
  if (room.roulettePicker !== id) throw Error('Du bist nicht an der Reihe.');
  if (!Number.isInteger(index) || index < 0 || index >= room.rouletteSize || room.rouletteOpened.includes(index))
    throw Error('Dieses Feld kann nicht gewählt werden.');
  const name = room.players.get(id)?.name || 'Spieler';
  stop(room);
  room.rouletteLast = { index, name, automatic };
  if (index === room.rouletteNiete) {
    room.loserID=id;tally(room,id,"roulette");room.chaosLoserName = name;
    room.phase = 'chaosReveal';
    schedule(room, 2, () => startChaosWheel(room));
  } else {
    room.rouletteOpened.push(index);
    room.roulettePicker = nextRoulettePlayer(room);
    room.phase = 'rouletteSafe';
    schedule(room, 1.5, () => startRouletteTurn(room));
  }
  broadcast(room);
}
// Schicksalsrad: Der Server bestimmt, auf welchem Feld das Rad landet.
// Jedes Handy animiert dasselbe Ergebnis anhand des gemeinsamen Zeitstempels.
function fieldsFor(room){return room.drinkFields||room.fateItems}
function refillDrink(room){
 room.drinkFields=Party.warmWheel(room)?Decks.draw('fate','warm',12,room.bag??={},room.starPrefs):Party.drinking(room)?Decks.draw('drink','mix',12,room.bag??={},room.starPrefs):null
}
function prepareFateTurn(room) {
  refillDrink(room)
  stop(room);
  if (room.mode !== 'fate') return;
  const online = room.active.filter(id => room.players.get(id)?.online);
  if (!online.length) {
    room.phase = 'fateReady';
    room.fatePlayer = null;
    broadcast(room);
    return;
  }
  event25(room);room.fatePlayer = online[(room.fateOffset||0)%online.length];
  if (!room.players.get(room.fatePlayer)?.online) room.fatePlayer = online[0];
  room.fateSpinAt = null;
  room.fateSelectedIndex = -1;
  room.fateOutcome = null;
  room.fateTarget = null;
  room.phase = 'fateReady';
  broadcast(room);
}
function startFateSpin(room) {
  if (room.phase !== 'fateReady') throw Error('Das Schicksalsrad ist gerade nicht bereit.');
  if (!room.fatePlayer || (!Party.special(room)&&!room.players.get(room.fatePlayer)?.online))
    room.fatePlayer = room.active.find(id => room.players.get(id)?.online) || null;
  if(!room.fatePlayer&&Party.special(room))return prepareRound(room);
  if (!room.fatePlayer) throw Error('Zum Drehen muss mindestens eine Person online sein.');
  if(Party.special(room))refillDrink(room)
  room.fateSelectedIndex = randomInt(0, fieldsFor(room).length);
  room.fateSpinAt = Date.now();
  room.fateOutcome = null;
  room.fateTarget = null;
  room.phase = 'fateSpin';
  schedule(room, 5.2, () => {
    if (room.phase !== 'fateSpin') return;
    const name = room.players.get(room.fatePlayer)?.name || 'Spieler';
    const index = room.fateSelectedIndex;
    const label = fieldsFor(room)[index];room.match26=Party.match(label,room.fatePlayer,live25(room));
    if (label === 'Du bist dran') room.fateOutcome = `${name} kann freiwillig einen Schluck trinken (auch alkoholfrei) oder eine kleine Aufgabe machen.`;
    else if (label === 'Alle außer dir') room.fateOutcome = `Alle außer ${name} können freiwillig einen Schluck trinken oder eine lustige Aufgabe machen.`;
    else if (label === 'Freilos') room.fateOutcome = `${name} hat Freilos – keine Aufgabe!`;
    else if (label === 'Wähle einen Mitspieler') room.fateOutcome = `${name} darf eine Person für eine freiwillige Challenge auswählen.`;
    else if (label === 'Mini-Challenge') room.fateOutcome = `${name}: ${Decks.draw('chaos','party',1,room.bag??={},room.starPrefs)[0]}`;
    else if (label === 'Noch mal drehen') room.fateOutcome = `${name} darf direkt noch einmal drehen!`;
    else room.fateOutcome = `${name}: ${label} (freiwillig).`;
    totals(room).draws++;tally(room,room.fatePlayer,"spins");room.phase = 'fateResult';
    stop(room);
    broadcast(room);
  });
  broadcast(room);
}
function nextFate(room) {
  if (room.phase !== 'fateResult') throw Error('Erst das Ergebnis abwarten.');
  if (fieldsFor(room)[room.fateSelectedIndex] === 'Wähle einen Mitspieler' && !room.fateTarget)
    throw Error('Bitte erst einen Mitspieler auswählen.');
  if(Party.special(room)){
    if(fieldsFor(room)[room.fateSelectedIndex]==='Noch mal drehen'){
      room.phase='fateReady'
      return startFateSpin(room)
    }
    room.turnsLeft--
    if(room.turnsLeft<=0||room.nextMode!==room.mode)return prepareRound(room)
    return room.mode==='roulette'?beginRouletteBoard(room):beginChaos(room)
  }
  // „Noch mal drehen“ gehört noch zur selben Person.
  if (fieldsFor(room)[room.fateSelectedIndex] !== 'Noch mal drehen') {room.fateTurns++;room.fateOffset=(room.fateOffset||0)+1}
  if (room.nextMode !== room.mode || room.fateTurns >= Party.count(room)) prepareRound(room);
  else prepareFateTurn(room);
}
// Nach der letzten Frage direkt zur neuen anonymen Frageneingabe –
// der Raum bleibt bestehen und niemand muss "Runde starten" drücken.
function prepareRound(room, increment = true, elected=false) {
  stop(room);
  if (increment) room.round++;
  // Moduswechsel gelten immer zum nächsten abgeschlossenen Rundenwechsel.
  if(room.mode!==room.nextMode)room.settings.cat='mix'
  room.mode = room.nextMode;
  if(room.mode==='mix'){room.mixing=true;room.settings.source='auto';if(!['hot','all18','warm'].includes(room.settings.cat))room.settings.cat='mix'}
  if(room.mixing&&connected(room).length>=2){
    if(!elected&&room.settings.mixStyle==='vote'&&Party.choices(room).length>1){
      resetRound(room);room.active=connected(room).map(p=>p.id);room.phase='ballot';room.poll=new Map()
      schedule(room,20,()=>endPoll(room));broadcast(room);return
    }
    room.mode=room.nextMode=Party.next(room)
  }
  resetRound(room)
  startForConnected(room)
}
function resetRound(room){
  room.table=null;
  room.duel=null;room.resume25=null;room.effect=null;room.neverResult=null;
  room.drinkFields=null
  room.tod=null;room.todQueue=[];room.drawnTasks=[];room.loserID=null;room.chaosAutoPass=false
  room.active=[]
  room.questions.clear();
  room.queue = [];
  room.current = null;
  room.index = 0;
  room.votes.clear();
  room.candidates = [];
  room.tie = [];
  room.tieVotes = 0;
  room.results = null;
  room.majorityResults = null;
  room.rpsPlayers = [];
  room.rpsChoices.clear();
  room.rpsReveal = [];
  room.rpsWinners = [];
  room.rpsLosers = [];
  room.rpsOriginal = [];
  room.rpsTarget = null;
  room.resolution = null;
  room.rpsLot = false;
  room.rpsRound = 0;
  room.chaosPool = [];
  room.chaosTotal = room.turnsLeft = 0;
  room.chaosRound = 0;
  room.chaosHolder = null;
  room.chaosLoserName = null;
  room.chaosWheelItems = [];
  room.chaosWheelIndex = -1;
  room.chaosWheelAt = null;
  room.chaosTask = null;
  room.chaosPasses = 0;
  room.rouletteBoard = 0;
  room.rouletteNextIndex = 0;
  room.rouletteNiete = -1;
  room.rouletteOpened = [];
  room.rouletteLast = null;
  room.roulettePicker = null;
  room.fateTurns = 0;
  room.fatePlayer = null;
  room.fateSpinAt = null;
  room.fateSelectedIndex = -1;
  room.fateOutcome = null;
  room.fateTarget = null;
}
function startForConnected(room){
  // Wer während der letzten Runde beigetreten ist, spielt jetzt mit.
  // Offline-Personen bleiben für den Wiedereinstieg gespeichert,
  // blockieren aber nicht die neue Runde.
  room.active = [...room.players.values()].filter(p => p.online).map(p => p.id);
  if (room.active.length < 2) {
    room.active = [];
    room.phase = 'waiting';
  } else if (room.mode === 'fate') {
    prepareFateTurn(room);
  } else {
    deal(room);
  }
  broadcast(room);
}
function nextQuestion(room) {
  room.index++;
  room.tie = [];
  room.results = null;
  room.majorityResults = null;
  room.tieVotes = 0;
  room.candidates = [...room.active];
  if (room.index < room.queue.length) {
    room.current = room.queue[room.index];
    startVote(room);
  } else {
    prepareRound(room);
  }
}
function startQuestions(room,entries=[...room.questions.values()]) {
  if (['chaos','roulette'].includes(room.mode)) {
    room.chaosPool = entries.sort(() => Math.random() - .5);
    room.chaosTotal = room.turnsLeft = Party.count(room);
    room.drawnTasks=[];
    room.chaosRound = 0;
    if (room.mode === 'roulette') {
      room.rouletteNextIndex = randomInt(0, room.active.length);
      beginRouletteBoard(room);
    } else beginChaos(room);
    return;
  }
  room.queue = Party.complete(room,entries,room.starPrefs)
    .map(value => room.mode === 'majority'
      ? { text: 'Wofür würdest du dich eher entscheiden?', options: value, order: Math.random() }
      : { text: value, order: Math.random() })
    .sort((a, b) => a.order - b.order);
  room.index = 0;
  room.tieVotes = 0;
  room.current = room.queue[0];
  room.candidates = [...room.active];
  startVote(room);
}
function promoteHostIfNeeded(room) {
  const host = room.players.get(room.host);
  if (host?.online) return;
  if (!room.hostOfflineAt) room.hostOfflineAt = Date.now();
  if (Date.now() - room.hostOfflineAt < 15000) return;
  const candidate = [...room.players.values()].find(p => p.online);
  if (candidate) {
    room.starPrefs=undefined;room.host = candidate.id;
    room.hostOfflineAt = null;
  }
}
function recoverHostLater(room) {
  clearTimeout(room.hostRecoveryTimer);
  room.hostRecoveryTimer = setTimeout(() => {
    if (!rooms.has(room.code)) return;
    promoteHostIfNeeded(room);
    broadcast(room);
  }, 15100);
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
  if (room.host === player.id) {
    room.hostOfflineAt = null;
    clearTimeout(room.hostRecoveryTimer);
  } else promoteHostIfNeeded(room);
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
  room.rpsOriginal = room.rpsOriginal.filter(x => x !== id);
  if (room.rpsTarget === id) room.rpsTarget = null;
  if (room.roulettePicker === id) room.roulettePicker = nextRoulettePlayer(room);
  if (room.mode === 'fate' && room.fatePlayer === id && room.phase === 'fateReady') {
    room.fatePlayer = room.active.find(pid => room.players.get(pid)?.online && pid !== id) || null;
  }
  if (room.host === id) {
    room.starPrefs=undefined;room.host = [...room.players.values()].find(x => x.online)?.id
      || room.players.keys().next().value || null;
  }
  if (socket) {
    socket.leave(room.code);
    socket.data = {};
  }
  if (room.players.size === 0) {
    stop(room);
    clearTimeout(room.hostRecoveryTimer);
    rooms.delete(room.code);
    return;
  }
  if (!wasActive) { broadcast(room); return; }
  if(room.table){stop(room);resetRound(room);room.phase='lobby';room.round=1;broadcast(room);return}
  if(room.phase==='ballot')room.poll.delete(id)
  if(room.phase==='battle'&&room.duel.pair.some(p=>p.id===id)&&room.active.length>=2)return afterFight(room)
  if(room.phase==='tod'&&room.active.length>=2){
    room.todQueue=room.todQueue.filter(x=>x!==id)
    if(room.tod.pid===id)nextTod(room)
    broadcast(room);return
  }
  if (room.active.length < 2) { prepareRound(room); return; }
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
  } else if (room.phase === 'fateReady') {
    prepareFateTurn(room);
  } else if (room.phase === 'roulettePick') {
    if (room.roulettePicker === id || !room.players.get(room.roulettePicker)?.online)
      room.roulettePicker = nextRoulettePlayer(room);
    startRouletteTurn(room);
  } else if (room.phase === 'chaosPlay') {
    if (room.chaosHolder === id || !room.players.get(room.chaosHolder)?.online) {
      room.chaosHolder = pickChaosHolder(room);
      room.chaosPasses++;
      room.chaosLastPassAt = Date.now();
      scheduleChaosPass(room);
    }
    broadcast(room);
  } else if (['rps', 'rpsresult'].includes(room.phase)) {
    if (room.rpsPlayers.length === 1) {
      stop(room);
      room.tie = [...room.rpsPlayers];
      room.rpsTarget = room.rpsPlayers[0];
      room.resolution = 'rps';
      room.phase = 'resolved';
      broadcast(room);
    } else if (room.phase === 'rps' && room.rpsChoices.size === room.rpsPlayers.length) finishRps(room);
    else if (room.phase === 'rpsresult' && room.rpsTarget && !room.players.has(room.rpsTarget)) {
      room.rpsTarget = null;
      room.rpsLosers = room.rpsLosers.filter(x => room.players.has(x));
      broadcast(room);
    } else broadcast(room);
  } else broadcast(room);
}

io.on('connection', socket => {
  socket.on('inviteInfo',(code,reply)=>{
    if(typeof reply!=='function')return
    const room=typeof code==='string' && /^\d{6}$/.test(code) && rooms.get(code)
    if(!room)return reply({closed:true})
    reply({host:room.players.get(room.host)?.name||'–',count:room.players.size,running:!['lobby','waiting'].includes(room.phase)})
  })
  socket.on('join', (data = {}, callback) => {
    if(rooms.get(socket.data.room)?.players.get(socket.data.id)?.socket===socket.id)
      return fail(callback,'Du bist bereits in einem Raum.')
    const name = clamp(data.name, 24);
    let code = clamp(data.code, 6).toUpperCase();
    if (!name) return fail(callback, 'Bitte einen Namen eingeben.');
    let room;
    if (data.create) {
      do { code = String(randomInt(100000, 1000000)); } while (rooms.has(code));
      room = {
        code, host: null, players: new Map(), phase: 'lobby', round: 1,
        mode: 'who', nextMode: 'who', majorityResults: null,
        chaosPool: [], chaosTotal: 0, chaosRound: 0, chaosHolder: null,
        chaosLoserName: null, chaosTask: null, chaosWheelAt: null,
        chaosWheelIndex: -1, chaosWheelItems: [], chaosPasses: 0,
        chaosStartedAt: null, chaosLastPassAt: 0, chaosPassTimer: null,
        rouletteBoard: 0, rouletteNextIndex: 0, rouletteNiete: -1,
        rouletteOpened: [], rouletteLast: null, roulettePicker: null,
        fateTurns: 0, fatePlayer: null, fateSelectedIndex: -1,
        fateSpinAt: null, fateOutcome: null, fateTarget: null, fateItems: Decks.fateSet(FATE_FIELDS),
        active: [], questions: new Map(), queue: [], current: null, index: 0,
        votes: new Map(), candidates: [], results: null, tie: [], tieVotes: 0,
        rpsPlayers: [], rpsOriginal: [], rpsChoices: new Map(), rpsRound: 0, rpsLot: false, rpsDuration: 20,
        rpsReveal: [], rpsWinners: [], rpsLosers: [], rpsTarget: null,
        resolution: null, deadline: null, timer: null,
        hostOfflineAt: null, hostRecoveryTimer: null,
        settings: { source:'own',cat:'mix',seconds: 30, rpsSeconds: 20 }
      };
      rooms.set(code, room);
    } else room = rooms.get(code);
    if (!room) return fail(callback, 'Raum nicht gefunden oder bereits geschlossen.');
    let player = data.token ? [...room.players.values()].find(p=>p.token===data.token) : null;
    if(data.token&&!player)return fail(callback,'Deine Sitzung ist abgelaufen.')
    if (!player) {
      if (room.players.size >= 10) return fail(callback, 'Dieser Raum ist voll (maximal 10).');
      player = { token:randomUUID(),id: randomUUID(), name, avatar:avatarOf(data.avatar), online: true, socket: null };
      room.players.set(player.id, player);
    }
    if (data.create) room.host = player.id;
    attach(socket, room, player);
    if(room.phase==='fateReady'&&!room.fatePlayer&&room.active.includes(player.id))room.fatePlayer=player.id
    callback?.({ ok: true, code, token:player.token,id:player.id, name: player.name });
    if (room.phase === 'waiting' && [...room.players.values()].filter(p => p.online).length >= 2)
      prepareRound(room, false);
    else broadcast(room);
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
  action('elect',(g,id,{mode})=>{
   if(g.phase!=='ballot'||!g.active.includes(id)||g.poll.has(id)||!g.mixQueue.includes(mode))throw Error('Diese Wahl ist vorbei.')
   g.poll.set(id,mode)
   if(live25(g).every(p=>g.poll.has(p.id)))endPoll(g)
  })
  action('duel25',(g,id,{token,score,next})=>{
   if(g.phase!=='battle'||g.duel.token!==token)throw Error('Dieses Duell ist vorbei.')
   if(next&&g.host===id)return afterFight(g)
   if(!Party.score(g,g.duel,id,score))throw Error('Kein offener Versuch.')
  })

  action('tod',(room,id,data)=>{
    const turn=room.tod
    if(room.phase!=='tod'||!turn||data.turn!==turn.turn)throw Error('Dieser Zug ist vorbei.')
    const cmd=data.cmd
    if(id!==turn.pid&&!(room.host===id&&cmd==='pass'))throw Error('Du bist noch nicht dran.')
    if(cmd==='done'&&turn.card)tally(room,id,turn.card.kind)
    if(cmd==='pass'||(cmd==='done'&&turn.card))return between(room,()=>nextTod(room))
    if(!turn.card&&['truth','dare'].includes(cmd)){
      turn.card=Decks.todPick(turn.age,cmd,room.bag??={},room.starPrefs,room.settings.level)
      room.match26=Party.match(turn.card.text,turn.pid,live25(room))
    }else if(cmd==='time'&&turn.card?.seconds&&!turn.card.until){
      turn.card.until=Date.now()+turn.card.seconds*1000
    }else throw Error('Auswahl nicht mehr verfügbar.')
  })
  action('lobby',(room,id)=>{
    if(id!==room.host)throw Error('Nur der Gastgeber kann das Spiel wechseln.')
    if(room.phase==='lobby')return
    stop(room)
    resetRound(room)
    room.mode=room.nextMode=room.mixing?'mix':room.mode
    room.mixing=false;room.mixQueue=[];room.upcoming=null
    room.phase='lobby';room.round=1
  })
  socket.on('react',index=>{
    const room=rooms.get(socket.data.room),p=room?.players.get(socket.data.id)
    if(!p||p.socket!==socket.id||!Number.isInteger(index)||index<0||index>4)return
    if(!['result','rpsresult','resolved','chaosPrize','fateResult'].includes(room.phase))return
    if(Date.now()-(p.reactedAt||0)<1000)return
    p.reactedAt=Date.now()
    io.to(room.code).emit('reaction',index,p.id)
  })
  action('avatar',(room,id,data)=>{
    if(room.phase!=='lobby')throw Error('Figuren können nur in der Lobby geändert werden.')
    room.players.get(id).avatar=avatarOf(data.avatar)
  })
  action('cardsConfig',Cards31.configure)
  action('cardMove',(room,id,data)=>{
    const peek=Cards31.move(room,id,data)
    if(peek)socket.emit('spy31',peek)
  })
  action('mode', (room, id, data) => {
    if (room.host !== id) throw Error('Nur der Gastgeber kann den Spielmodus wechseln.');
    if(room.phase!=='lobby'&&(Cards31.cardMode(data.mode)||Cards31.cardMode(room.mode)))throw Error('Bitte zuerst zurück in die Lobby.')
    if (!['farben','rang','duel','never','who', 'majority', 'chaos', 'roulette', 'fate','tod','mix'].includes(data.mode)) throw Error('Ungültiger Spielmodus.');
    if(data.mode==='mix'&&room.phase!=='lobby')throw Error('Party-Mix bitte in der Lobby auswählen.')
    room.mixing=false;room.mixQueue=[]
    if(room.nextMode!==data.mode&&room.phase==='lobby')room.settings.cat='mix'
    room.nextMode = data.mode;
    // Vor Spielbeginn oder vor der ersten Frage der Runde direkt umschalten.
    // Sobald jemand etwas eingereicht hat, bleibt diese Runde unverändert.
    if (room.phase === 'lobby' || room.phase === 'waiting' ||
        (room.phase === 'submit' && room.questions.size === 0)) {
      room.mode = room.nextMode;if(room.phase==='submit')prepareRound(room,false);
    } else if (room.phase === 'fateReady' && room.fateTurns === 0) {
      // Vor dem ersten Dreh direkt wechseln, ohne einen Pflichtdreh.
      prepareRound(room, false);
    }
  });
  action('fateFields', (room, id, data) => {
    if (id !== room.host) throw Error('Nur der Gastgeber darf das Rad bearbeiten.');
    if (['fateSpin', 'fateResult'].includes(room.phase))
      throw Error('Bitte bis zur nächsten Drehung warten.');
    if (!Array.isArray(data.fields) || data.fields.length < 2 || data.fields.length > 12)
      throw Error('Bitte 2 bis 12 Felder angeben.');
    const fields = data.fields.map(item => clamp(item, 80));
    if (fields.some(item => item.length < 2))
      throw Error('Jedes Feld braucht mindestens zwei Zeichen.');
    if (new Set(fields.map(item => item.toLocaleLowerCase('de-DE'))).size !== fields.length)
      throw Error('Doppelte Felder bitte umbenennen.');
    room.fateItems = Decks.fateSet(fields,room.starPrefs);
  });
  action('settings', (room, id, data) => {
    if (id !== room.host) throw Error('Nur der Gastgeber kann Einstellungen ändern.');
    const allowed25={mixStyle:['blocks','shuffle','vote'],duelWheel:['chaos','fate','drink','warm'],bonus:[true,false],surprises:[true,false],neverTask:[true,false],anonymous:[true,false]}
    const option=Object.keys(allowed25).find(k=>Object.hasOwn(data,k))
    if(option||Object.hasOwn(data,'amounts')){
     if(room.phase!=='lobby')throw Error('Nur vor dem Start.')
     if(option&&allowed25[option].includes(data[option]))room.settings[option]=data[option]
     else if(!option&&data.amounts&&typeof data.amounts==='object'&&Object.entries(data.amounts).every(([m,n])=>Party.modes.includes(m)&&Number.isInteger(n)&&n>=1&&n<=20))room.settings.amounts=data.amounts
     else throw Error('Ungültige Spieloption.')
     return
    }

    if(Object.hasOwn(data,'penaltyWheel')||Object.hasOwn(data,'singleWheel')){
      if(room.phase!=='lobby')throw Error('Das Rad wird vor dem Start gewählt.')
      const key=Object.hasOwn(data,'penaltyWheel')?'penaltyWheel':'singleWheel'
      if(!(key==='singleWheel'&&data[key]==='warm')&&!['fate','drink'].includes(data[key])&&!(key==='penaltyWheel'&&data[key]==='task'))throw Error('Unbekanntes Rad.')
      if(key==='penaltyWheel'&&data[key]!=='task'&&room.settings.cat==='warm')room.settings.cat='mix';room.settings[key]=data[key];return
    }
    if(['rotation','randomTurn','level','turnCount'].some(k=>Object.hasOwn(data,k))){
      if(room.phase!=='lobby')throw Error('Bitte vor dem Start einstellen.')
      if(Party.lengths.includes(data.turnCount))room.settings.turnCount=data.turnCount
      else if(Array.isArray(data.rotation)&&data.rotation.length>=2&&data.rotation.length<=8&&new Set(data.rotation).size===data.rotation.length&&data.rotation.every(m=>Party.modes.includes(m)))room.settings.rotation=data.rotation
      else if(typeof data.randomTurn==='boolean')room.settings.randomTurn=data.randomTurn
      else if(['all','soft','mid','bold'].includes(data.level))room.settings.level=data.level
      else throw Error('Bitte mindestens zwei verschiedene Spiele wählen.')
      return
    }
    if (['own','auto','both'].includes(data.source)||['mix','party','flirt','hot','group','group18','solo18','all18','warm'].includes(data.cat)){
      if(room.phase!=='lobby')throw Error('Inhalte bitte vor dem Start wählen.')
      if(['own','auto','both'].includes(data.source)){room.settings.source=data.source;if(data.source==='own')room.settings.cat='mix'}
      else {
        if(['group','group18','solo18'].includes(data.cat)&&!['chaos','roulette'].includes(room.mode))throw Error('Nur für das Aufgabenrad.')
        room.settings.cat=data.cat;if(data.cat==='warm'&&['chaos','roulette'].includes(room.mode))room.settings.penaltyWheel='task'
      }
    } else if (Object.hasOwn(data, 'rpsSeconds')) {
      if (![10, 15, 20, 30].includes(Number(data.rpsSeconds)))
        throw Error('Ungültige Zeit für Stein, Schere, Papier.');
      room.settings.rpsSeconds = Number(data.rpsSeconds);
    } else if (Object.hasOwn(data, 'seconds')) {
      if (![15, 30, 45, 60, 90].includes(Number(data.seconds)))
        throw Error('Ungültige Abstimmungszeit.');
      room.settings.seconds = Number(data.seconds);
    } else throw Error('Keine gültige Einstellung angegeben.');
  });
  action('starPrefs',(room,id,data)=>{
    if(id!==room.host)throw Error('Nur der Gastgeber kann die Gewichtung ändern.')
    room.starPrefs=Decks.preferences(data)
  })
  action('start', (room, id, data) => {
    if (id !== room.host) throw Error('Nur der Gastgeber kann starten.');
    if (room.phase !== 'lobby') throw Error('Runde läuft bereits.');
    if(Cards31.cardMode(room.mode))return Cards31.dealCards(room)
    if(data.stars)room.starPrefs=Decks.preferences(data.stars);
    room.active = [...room.players.values()].filter(p => p.online).map(p => p.id);
    if (room.active.length < 2) throw Error('Mindestens zwei verbundene Spieler nötig.');
    room.questions.clear();
    if(room.mode==='mix')return prepareRound(room,false);
    if (room.mode === 'fate') prepareFateTurn(room);
    else deal(room);
  });
  action('skipOffline', (room, id) => {
    if (room.host !== id) throw Error('Nur der Gastgeber kann fehlende Spieler überspringen.');
    if (room.phase !== 'submit') throw Error('Nur während der Frageneingabe möglich.');
    // Bereits eingereichte Fragen dürfen bei einem Abbruch nicht verschwinden.
    const missingOffline = room.active.filter(pid =>
      !room.players.get(pid)?.online && !room.questions.has(pid));
    if (!missingOffline.length) throw Error('Keine fehlende Offline-Frage.');
    room.active = room.active.filter(pid => !missingOffline.includes(pid));
    if (room.active.length < 2) { prepareRound(room); return; }
    if (room.questions.size === room.active.length) startQuestions(room);
  });
  action('submit', (room, id, data) => {
    if (room.phase !== 'submit' || !room.active.includes(id))
      throw Error('Fragenabgabe nicht möglich.');
    if (room.questions.has(id)) throw Error('Du hast schon etwas eingereicht.');
    if (room.mode === 'chaos' || room.mode === 'roulette') {
      const challenge = clamp(data.text, 150);
      if (challenge.length < 5) throw Error('Bitte eine Challenge mit mindestens fünf Zeichen eingeben.');
      room.questions.set(id, challenge);
    } else if (room.mode === 'majority') {
      const a = clamp(data.a, 140), b = clamp(data.b, 140);
      if (a.length < 3 || b.length < 3) throw Error('Bitte beide Möglichkeiten eingeben (je mindestens drei Zeichen).');
      if (a.toLocaleLowerCase('de-DE') === b.toLocaleLowerCase('de-DE'))
        throw Error('A und B müssen verschieden sein.');
      room.questions.set(id, { a, b });
    } else {
      const question = clamp(data.text, 180);
      if (question.length < 5) throw Error('Bitte mindestens fünf Zeichen eingeben.');
      room.questions.set(id, question);
    }
    if (room.questions.size === room.active.length) startQuestions(room);
  });
  action('vote', (room, id, data) => {
    if (!['vote', 'tievote'].includes(room.phase) || !room.active.includes(id))
      throw Error('Abstimmung nicht offen.');
    if (room.votes.has(id)) throw Error('Du hast schon abgestimmt.');
    if(data.target===null){room.votes.set(id,null);if(room.votes.size===room.active.length)finishVote(room);return}
    if (['majority','never'].includes(room.mode)) {
      if (!['A', 'B'].includes(data.target)) throw Error('Bitte A oder B wählen.');
    } else if (!room.candidates.includes(data.target)) throw Error('Ungültige Auswahl.');
    room.votes.set(id, data.target);
    if (room.votes.size === room.active.length) finishVote(room);
  });
  // Der Gastgeber kann abwesende Personen im Warteraum entfernen,
  // damit Plätze für Nachzügler frei werden (maximal zehn Personen).
  action('removeOffline', (room, id) => {
    if (room.host !== id) throw Error('Nur der Gastgeber.');
    if (!['lobby', 'waiting', 'submit'].includes(room.phase))
      throw Error('Nur während der Vorbereitung oder Frageneingabe möglich.');
    for (const p of [...room.players.values()]) {
      // In der Frageneingabe aktive Offline-Spieler erst gezielt überspringen,
      // damit bereits abgegebene Fragen nicht versehentlich verloren gehen.
      if (!p.online && !room.active.includes(p.id)) removePlayer(null, room, p.id);
    }
  });
  action('finish', (room, id) => {
    if (id !== room.host) throw Error('Nur Gastgeber.');
    if (['vote', 'tievote'].includes(room.phase)) finishVote(room);
  });
  action('next', (room, id) => {
    if (id !== room.host) throw Error('Nur Gastgeber.');
    if(room.phase==='fateResult'){
      const label=fieldsFor(room)[room.fateSelectedIndex]
      if(label==='Noch mal drehen'||label==='Wähle einen Mitspieler'&&!room.fateTarget)return nextFate(room)
      return between(room,()=>nextFate(room))
    }
    else if (room.phase === 'chaosPrize') return between(room,()=>{
      if (room.nextMode !== room.mode || room.turnsLeft === 0) prepareRound(room);
      else if (room.mode === 'roulette') beginRouletteBoard(room);
      else beginChaos(room);
    })
    else if (room.phase === 'result') {
      if (room.mode === 'who' && room.tie.length > 1) beginTie(room);
      else between(room,()=>nextQuestion(room));
    } else if (room.phase === 'rpsresult') {
      if (room.rpsTarget) {
        room.tie = [room.rpsTarget];
        room.phase = 'resolved';
      } else {
        // Bei mehreren Verlierern treten nur diese erneut gegeneinander an.
        room.rpsPlayers = room.rpsLosers.length > 1 ? [...room.rpsLosers] : [...room.rpsPlayers];
        room.rpsRound++;
        startRps(room);
      }
    } else if (room.phase === 'resolved') between(room,()=>nextQuestion(room));
    else throw Error('Gerade nicht möglich.');
  });
  action('fateSpin', (room, id) => {
    if (room.host !== id) throw Error('Nur der Gastgeber startet das Schicksalsrad.');
    startFateSpin(room);
  });
  action('fateChoose', (room, id, data) => {
    if (room.phase !== 'fateResult' || fieldsFor(room)[room.fateSelectedIndex] !== 'Wähle einen Mitspieler' || room.fateTarget)
      throw Error('Gerade kann niemand ausgewählt werden.');
    if (id !== room.fatePlayer && id !== room.host) throw Error('Nur die drehende Person oder der Gastgeber darf auswählen.');
    if (!room.active.includes(data.target) || !room.players.has(data.target) || data.target === room.fatePlayer)
      throw Error('Bitte einen anderen Mitspieler wählen.');
    room.fateTarget = data.target;
    room.fateOutcome = `${room.players.get(room.fatePlayer)?.name || 'Spieler'} hat ${room.players.get(data.target)?.name || 'Spieler'} für eine freiwillige Mini-Challenge ausgewählt.`;
  });
  action('roulettePick', (room, id, data) => {
    if (!room.active.includes(id)) throw Error('Du spielst erst ab der nächsten Runde mit.');
    chooseRoulette(room, id, data.index);
  });
  action('chaosPass', (room, id) => {
    if(room.phase==='chaosPlay'&&Date.now()>=room.deadline)return finishChaos(room);
    if (room.phase !== 'chaosPlay' || room.chaosHolder !== id) throw Error('Du bist gerade nicht an der Reihe.');
    if (Date.now() - room.chaosLastPassAt < 180) throw Error('Einen Moment, bevor du weitergibst.');
    passChaos(room);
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
    clearTimeout(room.hostRecoveryTimer);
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
      if (room.mode === 'fate' && room.phase === 'fateReady' && room.fatePlayer === player.id) {
        room.fatePlayer = room.active.find(id => room.players.get(id)?.online) || null;
      }
      if (room.phase === 'roulettePick' && room.roulettePicker === player.id) {
        room.roulettePicker = nextRoulettePlayer(room);
        startRouletteTurn(room);
      }
      if (room.phase === 'chaosPlay' && room.chaosHolder === player.id) {
        room.chaosHolder = pickChaosHolder(room) || room.chaosHolder;
        room.chaosPasses++;
        room.chaosLastPassAt = Date.now();
        scheduleChaosPass(room);
      }
      if (room.host === player.id) {
        room.hostOfflineAt = Date.now();
        recoverHostLater(room);
      }
      broadcast(room);
    }
  });
});
http.listen(process.env.PORT || 3000,
  () => console.log('Mitternachtswahl läuft auf Port ' + (process.env.PORT || 3000)));
