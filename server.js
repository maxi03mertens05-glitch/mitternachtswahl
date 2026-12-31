import './deck.js';
function connected(g){return [...g.players.values()].filter(p=>p.online)}
function live25(g){return connected(g).filter(p=>g.active.includes(p.id))}
const ONLINE_LIMIT=15
function event25(g,eligible){assign3(g,eligible);Party.surprise(g,live25(g))}
function endPoll(g){
 if(g.phase!=='ballot')return
 g.chosen=Party.elect(g.mixQueue,[...g.poll.values()])
 prepareRound(g,false,true)
}
function between(g,go){
 if(!g.settings.bonus||live25(g).length<2||Math.random()>=.15)return go()
 const phase=g.phase
 g.bonusPhase=phase;g.resume25=()=>{g.phase=phase;g.bonusPhase=null;go()}
 fight(g)
}
function fight(g){
 if(live25(g).length<2)return prepareRound(g)
 stop(g);g.phase='battle';g.effect=null
 g.duel={...Party.duel(g,live25(g)),bonus:!!g.resume25,no:g.duelNo}
 assign3(g,g.duel.pair.map(p=>p.id))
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
 room.match26=null;event25(room,[pid]);room.tod={pid,number:Party.count(room)-room.todQueue.length,card:null,turn:randomUUID(),age:['hot','all18','warm'].includes(room.settings.cat)?room.settings.cat:'mix'}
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
const cardMode=m=>m==='farben'||m==='rang'||m==='bus'
function check(v,msg='Dieser Zug ist nicht möglich.'){if(!v)throw Error(msg)}
function configure(g,id,d){
 check(g.phase==='lobby'&&g.host===id&&cardMode(g.mode))
 if(g.mode==='bus')throw Error('Keine Kartenwahl.')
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
function busDeck(n=52){
 const deck=[]
 for(let i=0;i<n;i++)deck.push({v:i%13+2,c:Math.floor(i/13)%4,i})
 return shuffle(deck)
}
function busStart(g,seats){
 const deck=busDeck(seats.length*4+15>52?104:52)
 const hands=Object.fromEntries(seats.map(p=>[p,deck.splice(0,4)]))
 g.active=seats.slice();g.phase='cards'
 g.table={seats,hands,deck:deck.slice(0,15),open:[],places:[],turn:g.host,stage:'pyramid',rev:randomUUID(),given:[],skips:[],points:{},route:[],miss:0,tie:[],note:'Die unterste Reihe beginnt.'}
}
const busRow=n=>n<=5?1:n<=9?2:n<=12?3:n<=14?4:5
function busPending(g,t){
 const x=t.open.at(-1)
 return x?t.seats.filter(p=>g.players.get(p)?.online&&!t.skips.includes(p)&&t.hands[p].some(a=>a.v===x.v)):[]
}
function busView(g,t,id){
 const {seats,turn,stage,rev,open,note,given,points,route,miss,tie,driver,won,attempt}=t
 const pending=busPending(g,t)
 return {seats,turn,stage,rev,open,note,given,points,route,miss,tie,driver,won,attempt,
 row:busRow(open.length),hand:t.hands[id]||[],can:pending.includes(id),wait:pending.length,
 counts:Object.fromEntries(seats.map(i=>[i,t.hands[i].length]))}
}
function busTrip(t){
 t.stack=busDeck();t.route=[t.stack.pop()]
}
function busMove(g,t,id,d,auto=false){
 if(t.stage==='pyramid'){
  if(d.cmd==='give'||d.cmd==='pass'){
   check(busPending(g,t).includes(id))
   if(d.cmd==='pass'){t.skips.push(id);return}
   check(t.seats.includes(d.target)&&id!==d.target)
   const card=t.hands[id].find(x=>x.i===d.i&&x.v===t.open.at(-1)?.v)
   check(card)
   t.hands[id]=without(t.hands[id],[card])
   const n=busRow(t.open.length)
   t.points[d.target]=(t.points[d.target]||0)+n
   t.given.push({from:id,to:d.target,n});return
  }
  check(id===g.host&&d.cmd==='open')
  if(!auto)check(!busPending(g,t).length,'Es gibt noch passende Karten.')
  if(t.deck.length){
   t.open.push(t.deck.pop());t.skips=[];t.given=[];t.note='Karte '+t.open.length+' von 15'
  }else{
   const max=Math.max(...t.seats.map(p=>t.hands[p].length))
   let pool=t.seats.filter(p=>t.hands[p].length===max)
   if(pool.length>1){
    const ranks=shuffle(Array.from({length:Math.max(13,pool.length)},(_,i)=>i+2))
    t.tie=pool.map(p=>({p,v:ranks.pop(),lot:pool.length>13})).sort((a,b)=>a.v-b.v)
    pool=t.tie.map(x=>x.p)
   }
   t.stage='ride';t.turn=t.driver=pool[0];t.note='Fünf Stationen bis zum Ziel.';busTrip(t)
  }
 }else{
  check(id===t.driver&&['up','down'].includes(d.cmd))
  const a=t.route.at(-1),b=t.stack.pop()
  const ok=d.cmd==='up'?b.v>a.v:b.v<a.v
  t.attempt={a,b,up:d.cmd==='up',ok,auto}
  if(b.v===a.v){t.note='Gleichstand · Noch einmal tippen.';if(!t.stack.length)t.stack=busDeck()}
  else if(ok){t.route.push(b);t.note='Richtig! Eine Station weiter.'}
  else {t.miss++;t.note='Falsch · Zurück zum Start.';if(t.miss<5)busTrip(t)}
  if(t.miss>=5||t.route.length===6){
   t.won=t.route.length===6;t.note=t.won?'Ziel erreicht!':'Fünf Fehlversuche · Fahrt beendet.'
   g.phase='cardsEnd';t.turn=null
  }
 }
 t.rev=randomUUID()
}
function autoCards(g){
 const t=g.table
 if(g.mode==='bus')return busMove(g,t,t.stage==='ride'?t.driver:g.host,{cmd:t.stage==='ride'?(t.route.at(-1).v<8?'up':'down'):'open'},true)
 const pair=t.trade[0],id=pair?.a||t.turn
 const cmd=g.mode==='farben'?'draw':pair?'give':t.pile.length?'pass':'play'
 const ids=[...t.hands[id]].sort((a,b)=>a.v-b.v).slice(0,pair?.n||1).map(x=>x.i)
 move(g,id,{cmd,rev:t.rev,ids})
 t.note='Automatisch · '+t.note
}

function dealCards(g,previous=[]){
 const seats=ids(g),n=seats.length,rank=g.mode==='rang'
 check(n>=(rank?3:2),'Noch zu wenige Personen online.')
 g.active=seats.slice();assign3(g)
 if(g.mode==='bus'){busStart(g,seats);bias3(g,g.table);return}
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
 g.active=seats.slice();g.phase='cards';g.table=t;bias3(g,t)
}
function view(g,id){
 const t=g.table
 if(!t)return null
 if(g.mode==='bus')return busView(g,t,id)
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
  check(g.host===id);check(ids(g).length>=(g.mode==='rang'?3:2));g.round++;dealCards(g,t.places);return
 }
 if(g.phase==='cards'&&g.mode==='bus'&&(t.seats.includes(id)||id===g.host&&d.cmd==='open'))return busMove(g,t,id,d)
 check(g.phase==='cards'&&t.seats.includes(id))
 const peek=g.mode==='rang'?ranks(g,t,id,d):colors(g,t,id,d)
 t.rev=randomUUID()
 return peek
}

return {cardMode,configure,view,dealCards,move,autoCards}})()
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
    hostId:room.host,paused:!!room.paused,restored:!!room.restored,fault:!!room.fault,storeFail:!!room.storeFail,
    sync3:room.sync3,autoAt:room.autoAt,acting:activity(room),outcome3:room.outcome3,
    role3:room.settings.visibility==='open'||room.settings.visibility==='after'&&room.outcome3?room.random3:null,
    table:Cards31.view(room,id),match26:['tod','chaosPrize','fateResult'].includes(room.phase)?room.match26:null,
    effect:room.effect,neverResult:room.phase==='result'&&room.mode==='never'?{...room.neverResult,due:room.never48?.[id]}:null,
    ballot:room.phase==='ballot'?{options:room.mixQueue,voted:room.poll.has(id),count:room.poll.size}:null,
    duel:room.phase==='battle'?publicDuel(room,id):null,
    tod:room.phase==='tod'?room.tod:null,
    code: room.code,
    host: room.host === id,limit:ONLINE_LIMIT,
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
  if(rooms.get(room.code)!==room)return
  trackTimer(room);scored3(room);dirty.add(room)
  for (const [id, player] of room.players) {
    if (player.socket) io.to(player.socket).emit('state', state(room, id));
  }
}
function fail(callback, message) { if(typeof callback==='function')callback({ error: message }); }
function stop(room) {
  clearTimeout(room.timer);
  room.timer = null;
  clearTimeout(room.chaosPassTimer);
  room.chaosPassTimer = null;
  room.deadline = null;
}
function schedule(room, seconds) {
  stop(room);
  room.deadline = Date.now() + seconds * 1000;
  arm(room);
}
function startVote(room) {
  event25(room);room.phase = 'vote';
  room.votes.clear();
  schedule(room, room.settings.seconds);
  broadcast(room);
}
// Private Nachteile nur bei anwesenden, aktiven Personen auswerten.
function negative47(g,type){
 return [g.random3,...Object.values(g.manual3||{})].filter(r=>r?.type===type&&g.active.includes(r.id)&&g.players.get(r.id)?.online)
}
function forced47(g){return negative47(g,'loss')[0]?.id}
function finishVote(room) {
  if (!['vote', 'tievote'].includes(room.phase)) return;
  if(room.mode==='never'){
    room.never48={}
    for(const [id,v] of room.votes)if(['A','B'].includes(v)){
      const mod=effect48(room,id)
      room.never48[id]=mod>0?false:mod<0||v==='A'
    }
    room.neverResult=Party.answers(room,room.active.map(id=>room.players.get(id)),room.votes)
    if(Object.values(room.never48).includes(true)&&!room.neverResult.task&&room.settings.neverTask)
      room.neverResult.task=Decks.draw('chaos',room.settings.cat||'mix',1,room.bag??={},room.starPrefs)[0]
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
    const good=[],bad=[]
    for(const key of ['A','B'])for(const p of sides[key]){
      const mod=effect48(room,p.id)
      const result=mod||((key==='A'?1:-1)*Math.sign(a-b))
      if(result>0)good.push(p.id)
      if(result<0){bad.push(p.id);tally(room,p.id,'minority')}
    }
    totals(room).questions++;totals(room).votes+=a+b

    room.majorityResults = {
      good,bad, A: { votes: a, players: sides.A },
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
  if(room.mode==='who')for(const [id,n] of counts){
    const type=role48(room,id)
    if(type==='safe')counts.set(id,0)
    if(type==='luck')counts.set(id,Math.max(0,n-1))
  }
  if(room.mode==='who'&&[...room.votes.values()].some(id=>counts.has(id))){
    for(const {id} of negative47(room,'bad'))if(counts.has(id))counts.set(id,counts.get(id)+1)
    const target=forced47(room)
    if(counts.has(target)){
      // So wenige Stimmen wie möglich umverteilen, ohne die Summe zu erhöhen.
      while(true){
        let lead=null
        for(const [id,n] of counts)if(id!==target&&(lead===null||n>counts.get(lead)))lead=id
        if(lead===null||counts.get(lead)<counts.get(target))break
        if(!counts.get(lead)){counts.set(target,1);break}
        counts.set(lead,counts.get(lead)-1)
        counts.set(target,counts.get(target)+1)
      }
    }
  }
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
    schedule(room, room.settings.seconds);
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
  schedule(room, room.rpsDuration);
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
  schedule(room, 3);
  broadcast(room);
}
function finishChaos(room) {
  if (room.phase !== 'chaosPlay') return;
  const holder = room.players.get(room.chaosHolder);
  // Bei Offline-Ausfall nicht versehentlich einen abwesenden Spieler bestrafen.
  if (!holder?.online) room.chaosHolder = pickChaosHolder(room) || room.chaosHolder;
  const live=live25(room).map(p=>p.id)
  const risk=live.filter(id=>effect48(room,id)<=0)
  const bad=risk.filter(id=>effect48(room,id)<0)
  const pool=bad.length?bad:risk.length?risk:live.filter(id=>role48(room,id)!=='safe')
  if(pool.length&&!pool.includes(room.chaosHolder))room.chaosHolder=pool[randomInt(pool.length)]
  room.chaosHolder=forced47(room)||room.chaosHolder
  room.loserID=room.chaosHolder;tally(room,room.loserID,"chaos");room.chaosLoserName = room.players.get(room.chaosHolder)?.name || 'Spieler';
  room.phase = 'chaosReveal';
  schedule(room, 2000 / 1000);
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
  schedule(room, 5.2);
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
  schedule(room, 15);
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
  const forced=forced47(room)
  const type=role48(room,id)
  const free=Array.from({length:room.rouletteSize},(_,i)=>i).filter(i=>i!==index&&!room.rouletteOpened.includes(i))
  const available=live25(room).filter(p=>p.id!==id&&role48(room,p.id)!=='safe')
  const protect=available.length&&(type==='safe'||type==='luck'&&randomInt(4)===0)
  if(forced===id||(!forced&&type==='bad'&&randomInt(4)===0))room.rouletteNiete=index
  else if((forced||protect)&&index===room.rouletteNiete&&free.length)room.rouletteNiete=free[randomInt(free.length)]
  if (index === room.rouletteNiete) {
    room.loserID=id;tally(room,id,"roulette");room.chaosLoserName = name;
    room.phase = 'chaosReveal';
    schedule(room, 2);
  } else {
    room.rouletteOpened.push(index);
    room.roulettePicker = nextRoulettePlayer(room)
    if(free.length===1){
      const risk=live25(room).filter(p=>role48(room,p.id)!=='safe')
      if(forced)room.roulettePicker=forced
      else if(risk.length&&role48(room,room.roulettePicker)==='safe')room.roulettePicker=risk[randomInt(risk.length)].id
    }
    room.phase = 'rouletteSafe';
    schedule(room, 1.5);
  }
  broadcast(room);
}
// Schicksalsrad: Der Server bestimmt, auf welchem Feld das Rad landet.
// Jedes Handy animiert dasselbe Ergebnis anhand des gemeinsamen Zeitstempels.
function fieldsFor(room){return room.drinkFields||room.fateItems}
function refillDrink(room){
 room.drinkFields=Party.adultWheel(room)?Decks.draw('fate','hot',12,room.bag??={},room.starPrefs):Party.warmWheel(room)?Decks.draw('fate','warm',12,room.bag??={},room.starPrefs):Party.drinking(room)?Decks.draw('drink','mix',12,room.bag??={},room.starPrefs):null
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
  room.fatePlayer = online[(room.fateOffset||0)%online.length];event25(room,[room.fatePlayer]);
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
  if(room.mode==='fate'){
    const mod=effect48(room,room.fatePlayer)
    if(mod){
      const fields=fieldsFor(room).slice()
      if(mod>0)fields[room.fateSelectedIndex]='Freilos'
      else{
        const tasks=fields.map((x,i)=>['Freilos','Alle außer dir','Wähle einen Mitspieler','Noch mal drehen'].includes(x)?-1:i).filter(i=>i>=0)
        if(tasks.length)room.fateSelectedIndex=tasks[randomInt(tasks.length)]
        else fields[room.fateSelectedIndex]='Du bist dran'
      }
      room.drinkFields=fields
    }
  }
  room.fateSpinAt = Date.now();
  room.fateOutcome = null;
  room.fateTarget = null;
  room.phase = 'fateSpin';
  schedule(room, 5.2);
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
      schedule(room,20);broadcast(room);return
    }
    room.mode=room.nextMode=Party.next(room)
  }
  resetRound(room)
  startForConnected(room)
}
function resetRound(room){
  stop(room);room.paused=null;room.fault=false;room.restored=false;room.bonusPhase=null
  room.autoAt=null;room.autoKey=null;room.outcome3=null;room.random3=null;room.manual3=null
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
  if (Date.now() - room.hostOfflineAt < 60000) return;
  const candidate = [...room.players.values()].find(p => p.online);
  if (candidate) {
    room.dev=room.manual3=null;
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
  }, 60100);
}
function attach(socket, room, player) {
  // Bei erneutem Verbinden nur die jüngste Verbindung akzeptieren.
  if (player.socket && player.socket !== socket.id) {
    const old = io.sockets.sockets.get(player.socket);
    if (old) { old.leave(room.code); old.data = {}; old.emit('superseded3'); }
  }
  if(room.owner===player.id&&room.host!==player.id){room.host=player.id;room.dev=room.manual3=null;room.starPrefs=undefined}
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
  room.players.delete(id);if(room.owner===id)room.owner=null;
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
    room.dev=room.manual3=null;room.starPrefs=undefined;room.host = [...room.players.values()].find(x => x.online)?.id
      || room.players.keys().next().value || null;
  }
  if (socket) {
    socket.leave(room.code);
    socket.data = {};
  }
  room.owner??=room.host;
  if (room.players.size === 0) {
    stop(room);
    clearTimeout(room.hostRecoveryTimer);
    forget(room);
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
    reply({host:room.players.get(room.host)?.name||'–',count:room.players.size,limit:ONLINE_LIMIT,running:!['lobby','waiting'].includes(room.phase)})
  })
  socket.on('join', (data = {}, callback) => {
    if(!data||typeof callback!=='function')return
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
        settings: { source:'auto',cat:'mix',seconds: 30, rpsSeconds: 20 }
      };
      rooms.set(code, room);
    } else room = rooms.get(code);
    if (!room) return fail(callback, 'Raum nicht gefunden oder bereits geschlossen.');
    let player = data.token ? [...room.players.values()].find(p=>p.token===data.token) : null;
    if(data.token&&!player)return fail(callback,'Deine Sitzung ist abgelaufen.')
    if (!player) {
      if (room.players.size >= ONLINE_LIMIT) return fail(callback, `Dieser Raum ist voll (maximal ${ONLINE_LIMIT}).`);
      player = { token:randomUUID(),id: randomUUID(), name, avatar:avatarOf(data.avatar), online: true, socket: null };
      room.players.set(player.id, player);
    }
    if (data.create) room.owner=room.host = player.id;
    socket.data.dev=false;attach(socket, room, player);
    if(room.phase==='fateReady'&&!room.fatePlayer&&room.active.includes(player.id))room.fatePlayer=player.id
    callback?.({ ok: true, code, token:player.token,id:player.id, name: player.name });
    if (!room.paused&&room.phase === 'waiting' && [...room.players.values()].filter(p => p.online).length >= 2)
      prepareRound(room, false);
    else broadcast(room);
  });
  function action(event, callback) {
    socket.on(event, (data = {}, ack) => {
      const room = rooms.get(socket.data.room);
      const id = socket.data.id;
      if (!room || room.players.get(id)?.socket !== socket.id)
        return fail(ack, 'Nicht verbunden.');
      if(room.paused&&!['control3','lobby','starPrefs','dev3'].includes(event))return fail(ack,'Das Spiel pausiert.')
      try { const response=callback(room, id, data); broadcast(room); if(typeof ack==='function')ack(event==='dev3'&&response?{ok:true,confirmation:response}:{ok:true}); }
      catch (error) { fail(ack, error.message); }
    });
  }
  action('control3',control3)
  action('options3',options3)
  action('dev3',(g,id,d)=>dev3(g,id,d,socket))
  socket.on('check3',(_,cb)=>{if(typeof cb==='function')cb(Date.now())})
  socket.on('refresh3',()=>{
    const g=rooms.get(socket.data.room)
    if(g?.players.get(socket.data.id)?.socket===socket.id)socket.emit('state',state(g,socket.data.id))
  })
  action('elect',(g,id,{mode})=>{
   if(g.phase!=='ballot'||!g.active.includes(id)||g.poll.has(id)||!g.mixQueue.includes(mode))throw Error('Diese Wahl ist vorbei.')
   g.poll.set(id,mode)
   if(live25(g).every(p=>g.poll.has(p.id)))endPoll(g)
  })
  action('duel25',(g,id,{token,score,next,ready})=>{
   if(g.phase!=='battle'||g.duel.token!==token||(!next&&(g.duel.loser||g.duel.tie)))throw Error('Dieses Duell ist vorbei.')
   if(next&&g.host===id)return afterFight(g)
   if(!g.duel.started){
    if(!ready||!g.duel.pair.some(p=>p.id===id))throw Error('Zuerst die Anleitung bestätigen.')
    const list=g.duel.ready??=[]
    if(!list.includes(id))list.push(id)
    if(list.length===2)g.duel.started=true
    return
   }
   if(!Party.score(g,g.duel,id,score,duel48(g,g.duel)))throw Error('Kein offener Versuch.')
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
      const mod=effect48(room,id)
      if(mod){
        turn.card.choose=mod>0
        turn.card.extra=Decks.todPick(turn.age,cmd,room.bag,room.starPrefs,room.settings.level).text
      }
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
    if (!['bus','farben','rang','duel','never','who', 'majority', 'chaos', 'roulette', 'fate','tod','mix'].includes(data.mode)) throw Error('Ungültiger Spielmodus.');
    if(data.mode==='mix'&&room.phase!=='lobby')throw Error('Party-Mix bitte in der Lobby auswählen.')
    room.mixing=false;room.mixQueue=[]
    if(room.nextMode!==data.mode&&(room.phase==='lobby'||room.phase==='submit'&&!room.questions.size||room.phase==='fateReady'&&!room.fateTurns))room.settings.cat='mix'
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
    const allowed25={mixStyle:['blocks','shuffle','vote'],duelWheel:['chaos','fate','drink','warm','hot'],bonus:[true,false],surprises:[true,false],neverTask:[true,false],anonymous:[true,false]}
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
      if(!(key==='singleWheel'&&['hot','warm'].includes(data[key]))&&!['fate','drink'].includes(data[key])&&!(key==='penaltyWheel'&&data[key]==='task'))throw Error('Unbekanntes Rad.')
      if(key==='penaltyWheel'&&data[key]!=='task'&&['warm','hot'].includes(room.settings.cat))room.settings.cat='mix';room.settings[key]=data[key];return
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
    if (['own','auto','both'].includes(data.source)||['mix','party','flirt','hot','group','group18','solo18','all18','warm','groups18','stars'].includes(data.cat)){
      if(room.phase!=='lobby')throw Error('Inhalte bitte vor dem Start wählen.')
      if(['own','auto','both'].includes(data.source)){room.settings.source=data.source;if(data.source==='own'||room.settings.cat==='stars')room.settings.cat='mix'}
      else {
        if(['group','group18','solo18','groups18'].includes(data.cat)&&!['chaos','roulette'].includes(room.mode))throw Error('Nur für das Aufgabenrad.')
        if(data.cat==='stars'&&(room.settings.source!=='auto'||!['who','never','majority','chaos','roulette'].includes(room.mode)))throw Error('Favoriten nur bei zufälliger Auswahl.')
        room.settings.cat=data.cat;if(['warm','hot'].includes(data.cat)&&['chaos','roulette'].includes(room.mode))room.settings.penaltyWheel='task'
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
    const warning=Decks.pinStars(room,room.starPrefs)
    if(warning)throw Error(warning)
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
  // damit Plätze für Nachzügler frei werden (maximal fünfzehn Personen).
  action('removeOffline', (room, id) => {
    if (room.host !== id) throw Error('Nur der Gastgeber.');
    if (!['lobby', 'waiting', 'submit'].includes(room.phase))
      throw Error('Nur während der Vorbereitung oder Frageneingabe möglich.');
    for (const p of [...room.players.values()]) {
      // In der Frageneingabe aktive Offline-Spieler erst gezielt überspringen,
      // damit bereits abgegebene Fragen nicht versehentlich verloren gehen.
      if (p.id!==room.owner && !p.online && !room.active.includes(p.id)) removePlayer(null, room, p.id);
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
    if(typeof ack==='function')ack({ ok: true });
  });
  socket.on('closeRoom', (_data = {}, ack) => {
    const room = rooms.get(socket.data.room);
    if (!room || room.host !== socket.data.id)
      return fail(ack, 'Nur der Gastgeber darf den Raum schließen.');
    stop(room);
    clearTimeout(room.hostRecoveryTimer);
    forget(room);
    for (const player of room.players.values()) {
      const client = player.socket && io.sockets.sockets.get(player.socket);
      if (client) { client.leave(room.code); client.data = {}; client.emit('roomClosed'); }
    }
    if(typeof ack==='function')ack({ ok: true });
  });
  socket.on('disconnect', () => {
    const room = rooms.get(socket.data.room);
    const player = room?.players.get(socket.data.id);
    if (player && player.socket === socket.id) {
      player.online = false;
      player.socket = null;
      if(room.phase!=='lobby'&&!connected(room).length)pause3(room)
      if (!room.paused&&room.mode === 'fate' && room.phase === 'fateReady' && room.fatePlayer === player.id) {
        room.fatePlayer = room.active.find(id => room.players.get(id)?.online) || null;
      }
      if (!room.paused&&room.phase === 'roulettePick' && room.roulettePicker === player.id) {
        room.roulettePicker = nextRoulettePlayer(room);
        startRouletteTurn(room);
      }
      if (!room.paused&&room.phase === 'chaosPlay' && room.chaosHolder === player.id) {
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
import fs from 'node:fs'
import {serialize,deserialize} from 'node:v8'
const store3=process.env.MW_DATA_DIR||pathJoin(process.cwd(),'.mw-private')
const vault=code=>pathJoin(store3,code+'.bin')
const dirty=new Set()
function persist(g){
 dirty.delete(g)
 if(rooms.get(g.code)!==g)return
 try{
  const {timer,hostRecoveryTimer,chaosPassTimer,resume25,...data}=g
  const path=vault(g.code)
  fs.writeFileSync(path+'.new',serialize({...data,saved:Date.now()}),{mode:0o600})
  fs.renameSync(path+'.new',path)
 }catch(e){if(!g.storeFail)console.error('Speicherung fehlgeschlagen',e.message);g.storeFail=true}
}
function forget(g){
 dirty.delete(g);rooms.delete(g.code)
 try{fs.rmSync(vault(g.code),{force:true})}catch{}
}
function restart3(){
 try{
  fs.mkdirSync(store3,{recursive:true,mode:0o700})
  for(const file of fs.readdirSync(store3).filter(f=>/^\d{6}\.bin$/.test(f))){
   try{
    const g=deserialize(fs.readFileSync(pathJoin(store3,file)))
    if(Date.now()-g.saved>12*3600000){forget(g);continue}
    for(const p of g.players.values()){p.online=false;p.socket=null}
    if(g.bonusPhase)g.resume25=()=>resumeBonus(g)
    g.hostOfflineAt=Date.now();g.emptySince=g.saved
    if(g.phase!=='lobby'){g.paused??=g.saved;g.restored=true}
    rooms.set(g.code,g)
   }catch(e){console.error('Raum nicht lesbar',e.message)}
  }
 }catch(e){console.error(e.message)}
}
function flush(){for(const g of dirty)persist(g)}
setInterval(flush,450).unref()
for(const event of ['SIGINT','SIGTERM'])process.on(event,()=>{flush();process.exit(0)})
function resumeBonus(g){
 const p=g.bonusPhase;g.bonusPhase=null;g.phase=p
 if(p==='tod')nextTod(g)
 else if(p==='fateResult')nextFate(g)
 else if(p==='chaosPrize')advancePrize(g)
 else nextQuestion(g)
}
function advancePrize(room){
 if(room.nextMode!==room.mode||room.turnsLeft===0)prepareRound(room)
 else if(room.mode==='roulette')beginRouletteBoard(room)
 else beginChaos(room)
}
function arm(g){
 clearTimeout(g.timer)
 if(!g.deadline||g.paused)return
 const phase=g.phase,at=g.deadline
 g.timer=setTimeout(()=>{
  if(g.paused||g.phase!==phase||g.deadline!==at||rooms.get(g.code)!==g)return
  try{expire(g)}catch(e){safestop(g,e)}
 },Math.max(1,at-Date.now()))
}
function safestop(g,e){
 console.error('Timer angehalten',e.message)
 stop(g);g.paused=Date.now();g.fault=true;g.autoAt=null;broadcast(g)
}
function pause3(g){
 if(g.paused)return
 g.paused=Date.now();clearTimeout(g.timer);clearTimeout(g.chaosPassTimer)
}
function resume3(g){
 if(!g.paused)return
 const delta=Date.now()-g.paused
 for(const key of ['deadline','autoAt','chaosStartedAt','chaosWheelAt','fateSpinAt','chaosLastPassAt'])if(g[key])g[key]+=delta
 if(g.tod?.card?.until)g.tod.card.until+=delta
 g.paused=null;g.restored=false;g.fault=false
 arm(g);if(g.phase==='chaosPlay')scheduleChaosPass(g)
}
function activity(g){
 const t=g.table
 if(g.phase==='cards')return g.mode==='bus'&&t.stage==='pyramid'?g.host:t.trade?.[0]?.a||t.turn
 if(g.phase==='tod')return g.tod?.pid
 if(g.phase==='roulettePick')return g.roulettePicker
 if(g.phase==='fateReady')return g.fatePlayer
 if(g.phase==='chaosPlay')return g.chaosHolder
}
function autoKey(g){
 if(g.phase==='cards')return g.table.rev
 if(g.phase==='tod')return g.tod.turn+!!g.tod.card+(g.tod.card?.until||'')
 if(g.phase==='battle'&&!g.duel?.loser&&!g.duel?.tie){
  if(!g.duel?.started)return g.duel?.pair.some(p=>!g.players.get(p.id)?.online)?'offline-'+g.duel.token:null
  return g.duel.token
 }
 if(g.phase==='fateReady')return g.fatePlayer+':'+g.fateTurns
 if(g.phase==='submit'&&g.active.some(id=>!g.players.get(id)?.online&&!g.questions.has(id)))return 'missing'
}
function trackTimer(g){
 const key=autoKey(g)
 if(key!==g.autoKey){
  g.autoKey=key
  const sec=g.settings.autoSec??45
  g.autoAt=key&&sec?Math.max((g.paused||Date.now())+sec*1000,g.tod?.card?.until||0):null
 }
}
function skip3(g){
 switch(g.phase){
  case 'cards':Cards31.autoCards(g);break
  case 'submit':startQuestions(g);break
  case 'ballot':endPoll(g);break
  case 'tod':nextTod(g);break
  case 'battle':afterFight(g);break
  case 'vote':case 'tievote':case 'rps':case 'rpsresult':case 'resolved':case 'result':stop(g);nextQuestion(g);break
  case 'roulettePick':case 'rouletteSafe':case 'chaosAnnounce':case 'chaosPlay':case 'chaosReveal':case 'chaosWheel':stop(g);g.turnsLeft--;advancePrize(g);break
  case 'chaosPrize':advancePrize(g);break
  case 'fateReady':case 'fateSpin':case 'fateResult':
   stop(g);if(g.mode!=='fate'){g.turnsLeft--;advancePrize(g)}
   else {g.fateOffset=(g.fateOffset||0)+1;if(++g.fateTurns>=Party.count(g))prepareRound(g);else prepareFateTurn(g)}break
  default:throw Error('Kein offener Zug.')
 }
}
function control3(g,id,d){
 if(g.host!==id)throw Error('Nur der Gastgeber.')
 const p=g.players.get(d.id)
 if(d.cmd==='transfer'){
  if(!p?.online||p.id===id)throw Error('Nur an einen anderen verbundenen Spieler.')
  g.owner=g.host=p.id;g.hostOfflineAt=null;clearTimeout(g.hostRecoveryTimer);g.starPrefs=undefined;g.dev=g.manual3=null;g.auth3=null;return
 }
 if(d.cmd==='kick'){
  if(!p||p.id===id||p.id===g.owner)throw Error('Spieler nicht entfernbar.')
  const s=io.sockets.sockets.get(p.socket)
  if(g.paused&&g.active.includes(p.id))throw Error('Bitte zuerst fortsetzen.')
  s?.emit('roomClosed');removePlayer(s,g,p.id);return
 }
 if(d.cmd==='repair'){
  if(!g.paused){
   if(!g.deadline&&['vote','tievote','rps','ballot','roulettePick','rouletteSafe','chaosPlay','chaosReveal','chaosAnnounce','chaosWheel','fateSpin'].includes(g.phase)){
    const delay={vote:g.settings.seconds,tievote:g.settings.seconds,rps:g.rpsDuration,ballot:15,roulettePick:15,chaosPlay:randomInt(3000,12001)/1000}
    schedule(g,delay[g.phase]||2)
   }else if(g.deadline)arm(g)
   if(g.phase==='chaosPlay')scheduleChaosPass(g)
   if(g.phase==='vote'&&g.votes.size===g.active.length)finishVote(g)
   if(g.phase==='submit'&&g.questions.size===g.active.length)startQuestions(g)
   if(g.phase==='cards'&&g.mode!=='bus'&&!g.table.seats.includes(g.table.turn))g.table.turn=g.table.seats.find(x=>g.table.hands[x]?.length)
   if(autoKey(g)&&!g.autoAt)g.autoKey=null
  }
  g.sync3=randomUUID();return
 }
 if(g.phase==='lobby')throw Error('Noch keine Partie.')
 if(d.cmd==='pause')return pause3(g)
 if(d.cmd==='resume')return resume3(g)
 if(d.cmd==='restart'||d.cmd==='round'){
  if(connected(g).length<(g.mode==='rang'?3:2))throw Error('Noch zu wenige Spieler online.')
  resetRound(g)
  if(d.cmd==='restart')g.round=1
  else g.round++
  if(Cards31.cardMode(g.mode))return Cards31.dealCards(g)
  if(g.mixing)g.nextMode='mix'
  return prepareRound(g,false)
 }
 if(!g.paused&&d.cmd==='skip')return skip3(g)
 throw Error('Bitte zuerst fortsetzen.')
}
setInterval(()=>{
 for(const g of rooms.values()){
  try{
   if(!connected(g).length){
    g.emptySince??=Date.now()
    if(Date.now()-g.emptySince>12*3600000){stop(g);forget(g)}
    continue
   }
   g.emptySince=null
   if(!g.players.get(g.host)?.online&&Date.now()-g.hostOfflineAt>=60000){
    promoteHostIfNeeded(g);broadcast(g)
   }
   if(g.paused||!g.autoAt||g.autoAt>Date.now())continue
   g.autoAt=null;g.autoKey=null
   if(g.phase==='fateReady')startFateSpin(g)
   else if(g.phase==='submit'){
    g.active=g.active.filter(id=>g.players.get(id)?.online||g.questions.has(id))
    if(g.active.length<2)prepareRound(g)
    else if(g.questions.size===g.active.length)startQuestions(g)
   }else skip3(g)
   broadcast(g)
  }catch(e){safestop(g,e)}
 }
},300).unref()

const types3=['luck','safe','bad','loss']
function options3(g,id,d){
 if(g.host!==id||g.phase!=='lobby')throw Error('Nur vor dem Start.')
 const {autoSec,summaryEvery,chance,visibility,types}=d
 if(![0,15,30,45,60].includes(autoSec)||![0,1,3,5].includes(summaryEvery)||![0,5,10,20,30].includes(chance)||!['open','hidden','after'].includes(visibility)||!Array.isArray(types)||!types.every(t=>types3.includes(t))||types.length>4||chance&&!types.length)throw Error('Bitte gültige Optionen und mindestens eine Rolle wählen.')
 Object.assign(g.settings,{autoSec,summaryEvery,chance,visibility,types:[...new Set(types)]})
}
function dev3(g,id,d,socket){
 if(g.host!==id)throw Error('Nur Gastgeber.')
 const now=Date.now()
 if(d.unlock){
  if(now<(socket.data.unlockAt||0))throw Error('Bitte kurz warten.')
  socket.data.unlockAt=now+2000
  if(d.unlock!==(process.env.MW_ADMIN_CODE||'3305'))throw Error('Code ungültig.')
  socket.data.dev=true
 }
 if(!socket.data.dev)throw Error('Code erforderlich.')
 if(d.cancel){g.dev=null;g.manual3=null}
 if(d.type){
  if(!types3.includes(d.type)||!g.players.has(d.id)||!['once','round','always'].includes(d.span))throw Error('Ungültige Rolle.')
  if(g.random3?.id===d.id&&!g.outcome3&&g.phase!=='lobby')throw Error('Diese Person hat bereits eine Zufallsrolle.')
  if(d.type==='loss'){
   if(g.random3?.type==='loss'&&!g.outcome3&&current48(g,d.id))throw Error('Für diesen Durchgang ist die Verliererrolle bereits vergeben.')
   if(g.phase==='tievote'&&!g.candidates.includes(d.id))throw Error('Diese Person steht nicht zur Stichwahl.')
   if(g.phase==='roulettePick'&&g.rouletteOpened.length===g.rouletteSize-1&&g.roulettePicker!==d.id)throw Error('Letztes Feld bereits vergeben. Bitte im nächsten Durchgang setzen.')
   for(const roles of [g.dev,g.manual3])for(const x of Object.values(roles||{}))if(x.type==='loss')delete roles[x.id]
  }
  g.dev={...g.dev,[d.id]:{type:d.type,id:d.id,span:d.span}}
  if(g.active.includes(d.id)&&!g.outcome3&&current48(g,d.id))activate3(g,d.id)
 }
 if(d.confirm43&&(d.type||d.cancel)){
  if(d.cancel)return {cleared:true}
  const current=g.manual3?.[d.id]
  const active=current?.type===d.type&&current.span===d.span&&current48(g,d.id)&&!g.outcome3&&!['lobby','submit','ballot','result','resolved'].includes(g.phase)
  return {id:d.id,type:d.type,span:d.span,active,mode:g.mode}
 }
 const list=Object.values({...g.manual3,...g.dev})
 socket.emit('private3',{...list.find(x=>x.id===d.id),list})
}
function activate3(g,id,eligible=g.active){
 for(const d of Object.values(g.dev||{})){
  if(id&&id!==d.id)continue
  if(!g.players.has(d.id)||d.span==='round'&&d.round!=null&&d.round!==g.round){delete g.dev[d.id];continue}
  if(!eligible.includes(d.id)||!g.players.get(d.id)?.online)continue
  g.manual3={...g.manual3,[d.id]:{...d}}
  if(d.span==='once')delete g.dev[d.id]
  if(d.span==='round')d.round=g.round
 }
}
function assign3(g,eligible=g.active){
 g.rolls48={};g.never48=null
 g.outcome3=null;g.manual3=null;g.random3=null
 activate3(g,null,eligible)
 const s=g.settings,options=eligible.filter(p=>!g.manual3?.[p]&&g.players.get(p)?.online)
 const types=(s.types||[]).filter(k=>k!=='loss'||!Object.values(g.manual3||{}).some(r=>r.type==='loss'))
 if(options.length&&types.length&&randomInt(100)<s.chance)g.random3={type:types[randomInt(types.length)],id:options[randomInt(options.length)]}
}
function role48(g,id){
 return g.manual3?.[id]?.type||(g.random3?.id===id?g.random3.type:null)
}
// Ein Los pro Person und Durchgang, unabhängig von Wiederverbindungen.
function effect48(g,id){
 const k=role48(g,id)
 if(!k)return 0
 if(k==='safe')return 2
 if(k==='loss')return -2
 const rolls=g.rolls48??={}
 if((rolls[id]??=randomInt(4))!==0)return 0
 return k==='luck'?1:-1
}
function current48(g,id){
 if(g.phase==='battle')return g.duel.pair.some(p=>p.id===id)&&!g.duel.tie&&!g.duel.loser
 if(g.phase==='tod')return g.tod.pid===id&&!g.tod.card
 if(g.phase==='fateReady')return g.mode==='fate'&&g.fatePlayer===id
 if(g.phase==='tievote')return g.candidates.includes(id)
 return ['vote','roulettePick','rouletteSafe','chaosAnnounce','chaosPlay'].includes(g.phase)
}
function duel48(g,d){
 const [a,b]=d.pair.map(p=>effect48(g,p.id))
 return a===b?null:a>b?0:1
}
function bias3(g,t){
 const bias=id=>({safe:3,luck:1,bad:-1,loss:-3})[role48(g,id)]||0
 const bus=g.mode==='bus',color=g.mode==='farben'
 const strength=x=>color?(x.c===-1?10:typeof x.v==='number'?(x.c===t.color||x.v===t.pile[0].v?2:0):x.c===t.color?8:6):x.v
 // Pro Pyramidenkarte kann höchstens eine passende Handkarte abgelegt werden.
 const hits=h=>{
  const values=t.deck.map(c=>c.v)
  let n=0
  for(const c of h){const i=values.indexOf(c.v);if(i>=0){values.splice(i,1);n++}}
  return n
 }
 const left=new Map(t.seats.map(p=>[p,Math.abs(bias(p))]))
 for(const p of t.seats.slice().sort((a,b)=>Math.abs(bias(b))-Math.abs(bias(a)))){
  const dir=Math.sign(bias(p)),mine=t.hands[p]
  while(left.get(p)>0){
   let best=0,swap
   for(const q of color?[null]:t.seats){
    if(q!==null&&(q===p||bias(q)&&(Math.sign(bias(q))===dir||!left.get(q))))continue
    const other=q===null?t.deck:t.hands[q]
    const before=bus?hits(mine):0,theirs=bus?hits(other):0
    for(let i=0;i<mine.length;i++)for(let j=0;j<other.length;j++){
     let delta
     if(bus){
      const a=mine.slice(),b=other.slice();a[i]=other[j];b[j]=mine[i]
      delta=dir*(hits(a)-before)
      if(bias(q)&&dir*(hits(b)-theirs)>=0)continue
     }else delta=dir*(strength(other[j])-strength(mine[i]))
     if(delta>best){best=delta;swap={i,j,other,q}}
    }
   }
   if(!swap)break
   const {i,j,other,q}=swap
   ;[mine[i],other[j]]=[other[j],mine[i]]
   left.set(p,left.get(p)-1)
   if(q!==null&&bias(q))left.set(q,left.get(q)-1)
  }
 }
 if(color)shuffle3(t.deck)
}
function shuffle3(a){for(let i=a.length-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}}
function record3(g,wins,losses){
 if(g.outcome3)return
 const ok=p=>g.players.has(p)
 const w=new Set(wins.filter(ok)),l=new Set(losses.filter(ok))
 g.outcome3={wins:[...w],losses:[...l],uid:randomUUID()}
 for(const p of w){tally(g,p,'wins');if(g.phase==='cardsEnd')tally(g,p,'cards');if(g.phase==='battle')tally(g,p,'duels')}
 for(const p of l)tally(g,p,'losses')
 const n=g.settings.summaryEvery??3
 g.scored=(g.scored||0)+1
 if(n&&g.scored%n===0)g.outcome3.summary=true
}
function scored3(g){
 const t=g.table,d=g.duel,active=g.active,others=ids=>active.filter(id=>!ids.includes(id))
 if(g.outcome3||g.phase==='lobby')return
 if(g.phase==='cardsEnd'){
  if(g.mode==='bus'){tally(g,t.driver,'bus');return record3(g,t.won?[t.driver]:others([t.driver]),t.won?[]:[t.driver])}
  const top=t.places[0]
  if(g.mode==='rang')return record3(g,[top],[t.places.at(-1)])
  return record3(g,[top],others([top]))
 }
 if(g.phase==='battle'&&(d?.loser||d?.tie))return record3(g,d.winner?[d.winner.id]:[],d.loser?[d.loser.id]:[])
 if(g.phase==='result'&&g.mode==='majority'){
  return record3(g,g.majorityResults.good||[],g.majorityResults.bad||[])
 }
 if(g.phase==='result'&&g.mode==='never')return record3(g,[],[])
 if((g.phase==='result'||g.phase==='resolved')&&g.mode==='who'&&g.tie.length<=1)return record3(g,g.tie.length?others(g.tie):[],g.tie)
 if(g.phase==='chaosReveal')return record3(g,others([g.loserID]),[g.loserID])
 if(g.phase==='fateResult'&&g.mode==='fate'||g.phase==='tod'&&g.tod?.card)return record3(g,[],[])
}

restart3()
http.listen(process.env.PORT || 3000,
  () => console.log('Mitternachtswahl läuft auf Port ' + (process.env.PORT || 3000)));

function expire(room){switch(room.phase){
case 'chaosAnnounce':{
    if (room.phase !== 'chaosAnnounce') return;
    room.phase = 'chaosPlay';
    room.chaosLastPassAt = 0;
    // Draw once per live turn. Only the server knows when to stop.
    room.chaosStartedAt = Date.now();
    schedule(room, randomInt(3000,12001)/1000);
    scheduleChaosPass(room);
    broadcast(room);
return
}
case 'chaosWheel':{
    if (room.phase !== 'chaosWheel') return;
    totals(room).draws++;tally(room,room.loserID,"spins");room.phase = 'chaosPrize';room.match26=Party.match(room.chaosTask,room.loserID,live25(room));
    room.drawnTasks.push(room.chaosTask);
    room.chaosPool=room.chaosWheelItems.filter(t=>t!==room.chaosTask);
    room.turnsLeft--;
    stop(room);
    broadcast(room);
return
}
case 'roulettePick':{
    if (room.phase !== 'roulettePick') return;
    if (!room.roulettePicker || !room.players.get(room.roulettePicker)?.online) {
      room.roulettePicker = nextRoulettePlayer(room);
      if (!room.roulettePicker) {
        schedule(room, 3);
        broadcast(room);
        return;
      }
    }
    const available = Array.from({length:room.rouletteSize}, (_, i) => i)
      .filter(i => !room.rouletteOpened.includes(i));
    if (available.length) chooseRoulette(room, room.roulettePicker, available[randomInt(0, available.length)], true);
return
}
case 'fateSpin':{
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
    if(room.mode==='fate'&&effect48(room,room.fatePlayer)<0){
      const pool=Party.adultWheel(room)?'hot':Party.warmWheel(room)?'warm':'mix'
      const extra=Decks.draw('chaos',pool,3,room.bag??={},room.starPrefs).find(t=>t!==label&&!Decks.sportCards.has(t))
      room.fateOutcome+=' Zusatzaufgabe für '+name+' · '+(extra||'Erzähl von einem lustigen Versprecher.')+' (freiwillig).'
    }
    totals(room).draws++;tally(room,room.fatePlayer,"spins");room.phase = 'fateResult';
    stop(room);
    broadcast(room);
return
}
case 'vote':case 'tievote':return finishVote(room)
case 'rps':return finishRps(room)
case 'chaosPlay':return finishChaos(room)
case 'chaosReveal':return startChaosWheel(room)
case 'rouletteSafe':return startRouletteTurn(room)
case 'ballot':return endPoll(room)
}}
