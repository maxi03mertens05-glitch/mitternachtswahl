const Kit=(()=>{
const titles={never:'Ich hab noch nie',duel:'Duell',mix:'Party-Mix',tod:'Wahrheit oder Pflicht',who:'Wer würde eher?',majority:'Mehrheit oder Minderheit',chaos:'Countdown-Chaos',roulette:'Risiko-Roulette',fate:'Schicksalsrad',finger:'Finger-Auswahl',tabu:'Sag’s anders'}
const tips={never:['Schreibt eine Aussage oder zieht eine Karte.','Wählt „Schon gemacht“, „Noch nie“ oder passt.','Seht das Ergebnis mit Namen oder nur als Anzahl. Alles ist freiwillig.'],duel:['Zwei Personen treten gegeneinander an.','Startet euren Versuch und folgt der Anweisung.','Vergleicht die Ergebnisse und seht, was das Rad auswählt.'],mix:['Wählt mindestens zwei Spiele und die Altersgruppe.','Wählt die Anzahl und die Reihenfolge der Durchgänge.','Bei Abstimmung wählt ihr das nächste Spiel gemeinsam.'],
 tod:['Wählt 16+ oder gemeinsam 18+. Spielt reihum oder in zufälliger Reihenfolge.','Wähle Wahrheit für eine Frage oder Pflicht für eine Aufgabe. Antworte laut oder mach die Aufgabe.','Mit „Erledigt“ oder „Passen“ geht es weiter. Körperkontakt braucht zwei klare Ja.'],
 who:['Schreibt Fragen oder zieht Karten.','Wählt geheim eine Person oder passt.','Seht nach jeder Frage die Stimmen. Bei Gleichstand gibt es ein Duell oder eine Stichwahl.'],
 majority:['Legt jeweils zwei Alternativen fest oder zieht Karten.','Stimmt für A oder B oder passt.','Die größere Gruppe gewinnt. Jetzt seht ihr die Namen.'],
 chaos:['Wählt euer Rad. Die Zeit wird jedes Mal neu ausgelost und bleibt geheim.','Gebt schnell weiter. Der rote Rand pulsiert im Takt. Schnelles Piepen kann ein Fehlalarm sein.','Bei Zeitablauf dreht sich das gewählte Rad für die Person am Zug.'],
 roulette:['Wählt das Rad für die Niete.','Wählt reihum ein freies Feld.','Wer die Niete aufdeckt, ist am Rad dran.'],
 fate:['Bearbeitet die Felder oder mischt ein neues Rad.','Dreht reihum.','Lest das Ergebnis vor. Ihr könnt jederzeit passen.'],
 finger:['Wählt die Dauer.','Legt je einen Finger aufs Display.','Haltet still, bis nur noch ein Finger leuchtet.'],
 tabu:['Bildet Teams und wählt die Schwierigkeit.','Erklärt den Begriff ohne die verbotenen Wörter.','Wertet die Karte und wechselt nach Ablauf der Zeit.']
}
const $=s=>document.querySelector(s), offline=()=>typeof S!=='undefined'
const style=document.createElement('style')
style.textContent=`
.mwTruth{text-align:center;overflow-wrap:anywhere}
.mwTruth .mwWho{margin:18px 0 6px;font-size:clamp(28px,8vw,42px);font-weight:900;color:#d4ff96}
.mwTruth .mwPrompt{color:#fff;font-size:clamp(19px,5.3vw,26px);font-weight:650;line-height:1.35;margin:18px 0 24px}
.mwTruth .mwChoices{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0}
.mwTruth .mwChoices button{font-size:18px;padding:24px 4px;min-height:88px;margin:0;color:#1b1028;background:linear-gradient(145deg,#9ef6ff,#9da5ff)}
.mwTruth .mwChoices button+button{background:linear-gradient(145deg,#ffa7d7,#ffcb81)}
.mwTimer{font-size:34px;font-weight:850;color:#c9ff80}

.mwCatalog{width:min(96vw,520px);padding:16px;max-height:92dvh;scrollbar-width:thin}
.mwCatalog .mwFilters{position:sticky;top:34px;background:#211832;z-index:2;padding:8px 0;border-bottom:1px solid #55426d}
.mwCatalog .mwTabs,.mwCatalog .mwSearch{display:flex;align-items:center;gap:6px}
.mwCatalog .mwTabs button{flex:1;font-size:15px;white-space:nowrap;margin:0;padding:7px 3px}
.mwCatalog [aria-pressed=true]{background:#cefc8f;color:#1b1622;border-color:transparent}
.mwCatalog small{font-size:12px}
.mwCatalog select,.mwCatalog input{margin:6px 0 0;padding:10px 12px;min-height:44px}
.mwCatalog [hidden]{display:none!important}
.mwCatalog .mwSearch button,.mwCatalog .mwItem button{font-size:23px;margin:6px 0 0;padding:0;width:46px;flex-shrink:0}
.mwCatalog .mwItem button{float:right;margin:0 0 8px 8px}
.mwCatalog .mwItem button[aria-pressed=true],.mwCatalog .mwSearch button[aria-pressed=true]{background:#ffdf8c;color:#402919}
.mwCatalog .mwItem{display:flow-root;font-size:17px;font-weight:600;line-height:1.4}
.mwCatalog .mwItem small{display:block;margin-bottom:7px;letter-spacing:.3px}
.mwCatalog .mwItem p{margin:7px 0 0;font-size:13px}
.mwCatalog summary{padding:12px 0;color:#ffdf8c;cursor:pointer}
.mwCatalog .mwSummary{color:#d8cde6;font-size:14px;padding:4px 0 10px}
.mwCatalog .more{width:100%}
.mwCatalog .mwHead{display:flex;align-items:center;justify-content:space-between;position:sticky;top:-16px;z-index:3;background:#211832;box-shadow:0 -12px 0 #211832;height:51px}
.mwCatalog .mwHead h2{font-size:clamp(16px,5vw,21px);margin:0}
.mwCatalog .mwHead button{margin:0;flex-shrink:0}
.mwCatalog .mwTabs small{opacity:.82;font-weight:450}
@media(max-height:540px){.mwCatalog .mwFilters{position:static}}

.mwBox{box-sizing:border-box;color:#fff;background:#211832;border:1px solid #796599;border-radius:22px;padding:20px;width:min(92vw,450px);max-height:86dvh;overflow:auto;overscroll-behavior:contain;font:16px/1.45 system-ui;text-align:left;overflow-wrap:anywhere}
.mwBox::backdrop{background:#090519cf;backdrop-filter:blur(6px)}
.mwBox h2{margin:8px 0 14px;font:800 25px/1.15 system-ui}
.mwBox p,.mwMini{font:14px/1.45 system-ui;color:#d9ccea}
.mwBox button,.mwBtn{cursor:pointer;background:#42315a;border:1px solid #73548d;color:white;border-radius:14px;font:650 15px system-ui;min-height:44px;padding:10px 14px;margin:4px 4px 4px 0;width:auto}
.mwBox .go{display:block;width:100%;background:#c9ff80;color:#181229}
.mwBox input,.mwPick{box-sizing:border-box;width:100%;border-radius:13px;border:1px solid #796599;background:#170f27;color:white;font:16px system-ui;padding:13px;margin:6px 0}
.mwItem{padding:14px 0;border-top:1px solid #56436d}
.mwItem small,.mwTag{color:#d2ff90;font:700 12px system-ui;letter-spacing:1px}
.mwMini{display:flex;align-items:center;margin:10px 0;gap:8px}
.mwMini input{width:20px;height:20px;accent-color:#c9ff80}
`
document.head.append(style)
function box(title){
 const d=document.createElement('dialog');d.className='mwBox';document.body.append(d)
 d.innerHTML='<button style="float:right" aria-label="Schließen">✕</button><div class="mwTag">MITTERNACHTSWAHL · 4.10</div><h2>'+title+'</h2><section></section>'
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>d.remove();d.showModal();return d
}
function tutorial(m,done=()=>{},force=false){
 const key='mw-guide-'+m
 if(!tips[m]||(!force&&localStorage.getItem(key)))return done()
 const d=box(titles[m]),area=d.querySelector('section')
 let n=0
 function paint(){
 area.innerHTML=(examples42[m]&&n===0?`<div class="demo42">${art42(m)}<div><small>BEISPIEL</small>${examples42[m]}</div></div>`:'')+'<div class="mwTag">SCHRITT '+(n+1)+' / 3</div><div style="font-size:21px;margin:18px 0 26px">'+tips[m][n]+'</div><button class="go">'+(n===2?'Verstanden':'Weiter →')+'</button><button>Überspringen</button>'
 area.querySelector('.go').onclick=()=>++n===3?d.close():paint()
 area.lastElementChild.onclick=()=>d.close()
 }
 d.addEventListener('close',()=>{localStorage.setItem(key,'1');done()});paint()
}
const storage='mw-private-v1',read=()=>JSON.parse(localStorage.getItem(storage)||'null')
const subtle=crypto.subtle,enc=new TextEncoder(),dec=new TextDecoder()
const bytes=n=>crypto.getRandomValues(new Uint8Array(n)),b64=x=>btoa(String.fromCharCode(...new Uint8Array(x))),un=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
const rsa={name:'RSA-OAEP',hash:'SHA-256'},aes={name:'AES-GCM',length:256}
async function derive(pin,salt){
 const key=await subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveKey'])
 return subtle.deriveKey({name:'PBKDF2',salt:un(salt),iterations:600000,hash:'SHA-256'},key,aes,false,['encrypt','decrypt'])
}
async function seal(k,data){
 const iv=bytes(12)
 return {iv:b64(iv),cipher:b64(await subtle.encrypt({name:'AES-GCM',iv},k,data))}
}
const decrypt=(k,x)=>subtle.decrypt({name:'AES-GCM',iv:un(x.iv)},k,un(x.cipher))
async function setup(pin){
 const pair=await subtle.generateKey({...rsa,modulusLength:2048,publicExponent:new Uint8Array([1,0,1])},true,['encrypt','decrypt'])
 const salt=b64(bytes(16)),wrap=await derive(pin,salt)
 return {salt,pub:await subtle.exportKey('jwk',pair.publicKey),priv:await seal(wrap,await subtle.exportKey('pkcs8',pair.privateKey)),items:[]}
}
async function pack(v,data){
 const pub=await subtle.importKey('jwk',v.pub,rsa,false,['encrypt'])
 const k=await subtle.generateKey(aes,true,['encrypt'])
 return {...await seal(k,enc.encode(JSON.stringify(data))),key:b64(await subtle.encrypt(rsa,pub,await subtle.exportKey('raw',k)))}
}
async function unlock(v,pin){
 const key=await subtle.importKey('pkcs8',await decrypt(await derive(pin,v.salt),v.priv),rsa,false,['decrypt'])
 return Promise.all(v.items.map(async item=>{
 const k=await subtle.importKey('raw',await subtle.decrypt(rsa,key,un(item.key)),aes,false,['decrypt'])
 return JSON.parse(dec.decode(await decrypt(k,item)))
 }))
}
function write(v,old){
 if(localStorage.getItem(storage)!==old)throw Error('Geändert')
 localStorage.setItem(storage,JSON.stringify(v))
}
async function collect(mode,data,yes){
 if(!yes)return
 try{
 const v=read();if(!v)return
 const item=await pack(v,{mode,data,day:new Date().toLocaleDateString('de-DE')})
 const current=read();if(current.salt!==v.salt)throw Error()
 const old=JSON.stringify(current);current.items.unshift(item);write(current,old)
 }catch{alert('Der Beitrag konnte nicht in der Sammlung gespeichert werden. Die Partie läuft weiter.')}
}
function choice(m){
 return read()?`<label class="mwMini"><input type="checkbox" id="${m==='fate'?'mwWheelKeep':'mwKeep'}" checked>In der privaten Sammlung auf diesem Handy speichern</label><button class="mwBtn" onclick="Kit.open('${m}')">Aus Sammlung wählen</button>`:`<button class="mwBtn" data-mw-init="${m}" onclick="Kit.open()">🔒 Sammlung einrichten</button>`
}
function reuse(m,data){
 if(m==='fate'){
 if(offline()){offlineWheelDraft=data.fields.slice();refreshOfflineSettings()}
 else {fateDraft=data.fields.slice();refreshGlobalSettings()}
 }else{
 const fields=m==='majority'?[['#a,#optionA',data.a],['#b,#optionB',data.b]]:[['#task,#question',data.text]]
 for(const [selector,value] of fields){const field=$(selector);if(!field||field.disabled)return alert('Eingabe bereits beendet.');field.value=value}
 }
 const check=$(m==='fate'?'#mwWheelKeep':'#mwKeep');if(check)check.checked=false
}
function open(mode){
 if(!subtle)return alert('Die Sammlung braucht HTTPS.')
 const d=box('Meine Sammlung'),area=d.querySelector('section')
 const creating=!read()
 if(creating)d.addEventListener('close',()=>{
 if(!read())return
 document.querySelectorAll('[data-mw-init]').forEach(x=>{x.outerHTML=choice(x.dataset.mwInit)})
 })
 let timeout,old=localStorage.getItem(storage),v=read()
 const lock=()=>d.close(),hide=()=>{if(document.hidden)lock()}
 const reset=()=>{clearTimeout(timeout);timeout=setTimeout(lock,90000)}
 document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',lock)
 d.addEventListener('close',()=>{clearTimeout(timeout);document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',lock);area.replaceChildren()})
 d.onpointerdown=d.oninput=reset;reset()
 area.innerHTML=`<p>${v?'Zum Öffnen PIN eingeben.':'Wähle mindestens sechs Ziffern. Danach werden eigene Eingaben auf diesem Handy gespeichert, solange das Häkchen gesetzt ist. Ohne PIN oder nach dem Löschen der Browserdaten gibt es keine Wiederherstellung.'}</p><form autocomplete="off"><input type="password" inputmode="numeric" placeholder="PIN" aria-label="PIN" required pattern="[0-9]{6,32}">${v?'':'<input type="password" inputmode="numeric" placeholder="PIN wiederholen" required>'}<button class="go">${v?'Entsperren':'Sammlung einrichten'}</button><p role="status"></p></form><p>Nur in diesem Browser · Keine Cloud. Die laufende Partie und Exporte sind außerhalb der PIN-Sperre.</p>`
 area.querySelector('form').onsubmit=async e=>{
 e.preventDefault();const [a,b]=area.querySelectorAll('input'),status=area.querySelector('[role=status]'),button=area.querySelector('button')
 if(b&&a.value!==b.value){status.textContent='Die PINs stimmen nicht überein.';return}
 button.disabled=true;status.textContent='Einen Moment …'
 try{
 const pin=a.value;a.value='';if(b)b.value=''
 if(!v){const fresh=await setup(pin);if(!d.open)return;write(fresh,old);v=fresh;old=JSON.stringify(v)}
 const rows=await unlock(v,pin);if(!d.open)return
 function show(){
 area.replaceChildren()
 function action(parent,label,fn){
 const btn=document.createElement('button');btn.textContent=label;parent.append(btn)
 btn.onclick=async()=>{btn.disabled=true;try{await fn()}catch{alert('Speichern fehlgeschlagen. Bitte die Sammlung erneut öffnen.');lock()}finally{btn.disabled=false}}
 }
 function commit(){write(v,old);old=JSON.stringify(v);show()}
 const visible=rows.filter(x=>!mode||mode===x.mode)
 const msg=document.createElement('p');msg.textContent=visible.length+' Einträge · '+(titles[mode]||'Alle Spiele')+' · Schließt nach 90 Sekunden Inaktivität.';area.append(msg)
 action(area,'Sperren',lock)
 const previous=localStorage.getItem('mw-wheel-fields-v1')
 if(previous&&(!mode||mode==='fate'))action(area,'Rad aus 2.7 übernehmen',async()=>{
 const fields=JSON.parse(previous)
 if(!Array.isArray(fields)||!fields.every(x=>typeof x==='string')||!confirm('Das alte Rad verschlüsselt übernehmen und die alte Kopie aus den Rad-Einstellungen entfernen?'))return
 const item={mode:'fate',day:'Version 2.7',data:{fields}}
 const packed=await pack(v,item)
 if(!d.open)return
 rows.unshift(item);v.items.unshift(packed);commit()
 if(localStorage.getItem('mw-wheel-fields-v1')===previous)localStorage.removeItem('mw-wheel-fields-v1')
 show()
 })
 function download(list){
 if(!list.length)return alert('Keine passenden Einträge.')
 if(!confirm('Diese JSON-Datei enthält die Texte im Klartext. Jetzt exportieren?'))return
 const link=document.createElement('a');link.download='Meine-Mitternachtswahl.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 action(area,'Alle exportieren',()=>download(visible));action(area,'★ exportieren',()=>download(visible.filter(r=>r.star)))
 if(!visible.length)msg.textContent+=' Eigene Beiträge mit Häkchen erscheinen hier nach dem Einreichen.'
 rows.forEach((row,i)=>{
 if(mode&&row.mode!==mode)return
 const div=document.createElement('div');div.className='mwItem';area.append(div)
 const small=document.createElement('small');small.textContent=titles[row.mode]+' · '+row.day;div.append(small)
 const desc=document.createElement('div'),x=row.data;desc.textContent=x.fields?.join(' • ')||x.text||x.a+' / '+x.b;div.append(desc)
 const update=async r=>{const packed=await pack(v,r);if(!d.open)return;rows[i]=r;v.items[i]=packed;commit()}
 if(mode)action(div,'Einsetzen',()=>{reuse(mode,x);lock()})
 action(div,row.star?'★ Favorit':'☆ Merken',()=>update({...row,star:!row.star}))
 action(div,'Bearbeiten',async()=>{
 const data={...x}
 if(x.fields){
 const s=prompt('Felder mit | trennen',x.fields.join('|'));if(!s)return
 data.fields=s.split('|').map(y=>y.trim())
 if(data.fields.length<2||data.fields.length>12||data.fields.some(y=>y.length<2||y.length>80)||new Set(data.fields.map(y=>y.toLowerCase())).size!==data.fields.length)return alert('2–12 verschiedene Felder mit je 2–80 Zeichen.')
 }else{
 for(const k of Object.keys(data)){const s=prompt(k==='text'?'Text':'Option '+k.toUpperCase(),data[k]);if(!s)return;data[k]=s.trim()}
 if(data.text!==undefined?(data.text.length<5||data.text.length>(row.mode==='who'?180:150)):(Math.min(data.a.length,data.b.length)<3||Math.max(data.a.length,data.b.length)>140||data.a.toLowerCase()===data.b.toLowerCase()))return alert('Bitte Länge und Auswahl prüfen.')
 }
 await update({...row,data})
 })
 action(div,'Löschen',()=>{if(confirm('Eintrag löschen?')){rows.splice(i,1);v.items.splice(i,1);commit()}})
 })
 }
 show()
 }catch{button.disabled=false;status.textContent=v?'PIN falsch oder Daten unlesbar.':'Einrichten fehlgeschlagen. Speicher prüfen.'}
 }
}
function safe25(value){
 const el=document.createElement('span');el.textContent=value;return el.innerHTML
}
function editAmount(m,n){
 const s=offline()?S.settings:state.settings
 set('amounts',{...s.amounts,[m]:+n})
}
function extras(m,s,host){
 const list=s.rotation||Party.modes
 const has=x=>m===x||m==='mix'&&list.includes(x)
 const pick=(title,k,opts,def)=>{
  const v=String(s[k]??def)
  return `<label class="mwField">${title}${host?`<select class="mwPick" aria-label="${title}" onchange="Kit.set('${k}',this.value==='true'?true:this.value==='false'?false:this.value)">${Object.entries(opts).map(([id,name])=>`<option value="${id}" ${v===id?'selected':''}>${name}</option>`).join('')}</select>`:`<strong>${opts[v]}</strong>`}</label>`
 }
 const toggle={false:'Aus',true:'Ein · 15 % pro Zug'}
 let out=''
 if(m==='mix'){
  out+=pick('Reihenfolge der Spiele','mixStyle',{blocks:'Spielblöcke mischen',shuffle:'Einzelzüge mischen',vote:'Nächstes Spiel wählen'},'blocks')
  const first4=out;out='<details data-fold4="extras"><summary>Durchgänge &amp; Extras</summary>';out=first4+out
  const rows=list.map(id=>{
   const n=s.amounts?.[id]||s.turnCount||10
   return `<label style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0">${titles[id]}${host?`<select class="mwPick" style="width:76px;margin:0" aria-label="Durchgänge ${titles[id]}" onchange="Kit.editAmount('${id}',this.value)">${Array.from({length:20},(_,i)=>`<option ${i+1===n?'selected':''}>${i+1}</option>`).join('')}</select>`:n}</label>`
  }).join('')
  out+=`<details data-amount25 style="margin:15px 0"><summary>Durchgänge je Spiel · ${list.reduce((v,id)=>v+(s.amounts?.[id]||s.turnCount||10),0)} gesamt</summary>${rows}</details><p class="tiny">${s.mixStyle==='vote'?'Ihr wählt aus den verbleibenden Spielen. Bei Gleichstand entscheidet das Los.':s.mixStyle==='shuffle'?'Nach jedem Zug wird neu gemischt. Die eingestellten Mengen bleiben erhalten.':'Jedes Spiel läuft als eigener Block.'}</p>`
 }
 if(has('never'))out+=pick('Ich hab noch nie · Auswertung','anonymous',{false:'Mit Namen',true:'Anonym · nur Anzahl'},false)+(s.cat==='warm'?'<p class="tiny">Schon gemacht · freiwillige Einsteigeraufgabe</p>':pick('Schon gemacht','neverTask',{false:'Freiwilliger Schluck',true:'Gemeinsame Aufgabe'},false))
 if(m!=='duel')out+=pick('Überraschungsrunden','surprises',toggle,false)+pick('Bonusduelle','bonus',toggle,false)
 if(s.surprises&&m!=='duel')out+='<p class="tiny">Alle sehen den Namen und die Sonderregel. Bei „Wer würde eher?“ werden Stimmen automatisch angepasst.</p>'
 if(s.bonus&&m!=='duel')out+='<p class="tiny">Zwei Personen spielen zwischendurch ein kurzes Duell. Danach geht es an derselben Stelle weiter.</p>'
 if((has('duel')||s.bonus)&&s.cat!=='warm'&&s.cat!=='hot')out+=pick('Duell · Rad','duelWheel',{hot:'18+ Only',warm:'🌱 Einsteiger · 16+ · 50',chaos:'Aufgabenrad',fate:'Schicksalsrad',drink:'Trinkrad · 18+'},'chaos')
 return m==='mix'?`<div class="card compact-card">${out}</details></div>`:`<details class="card compact-card" data-options25 ><summary>⚙ Spieloptionen ${s.bonus?' · ⚔️':''}${s.surprises?' · ⚡':''}</summary>${out}</details>`
}
function history25(){
 try{return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem('mw-last25')||'{}')).filter(([,t])=>Date.now()-t<86400000))}catch{return {}}
}
let last25=''
function remember(g){
 const local=offline()
 if(g.phase!=='battle'||g.duel?.token!==run25?.token)run25=null
 if(!local&&!g.host)return
 let text
 if(g.phase==='vote'){
  const opt=local?question():g.options
  text=g.mode==='majority'?`A · ${opt.a}\nB · ${opt.b}`:local?opt.text:g.question
 }else if(g.phase==='tod')text=local?g.todCard?.text:g.tod?.card?.text
 else if(g.phase==='prize'||g.phase==='chaosPrize')text=local?g.selectedTask:g.chaosTask
 else if(g.phase==='fateResult')text=local?g.spinItems?.[g.fateSelection]:g.fateItems[g.fateSelectedIndex]
 else if(g.phase==='battle'&&g.duel?.loser)text=g.duel.items[g.duel.index]
 else if(g.phase==='neverResult'||g.phase==='result')text=g.neverResult?.task
 const card=text&&Decks.catalog.find(e=>e.text===text)
 if(!card){last25='';return}
 if(last25===card.id)return
 last25=card.id
 try{localStorage.setItem('mw-last25',JSON.stringify({...history25(),[card.id]:Date.now()}))}catch{return}
 if(!local)send('starPrefs',starPayload())
}
function neverVote(g){
 const local=offline(),can=local||!g.hasVoted&&g.players.some(p=>p.active&&p.id===me?.id)
 const btn=(v,label)=>`<button class="btn ${v!=="'A'"?'secondary':''}" onclick="${local?`vote(${v})`:`send('vote',{target:${v}})`}">${label}</button>`
 return `<div class="card"><span class="eyebrow">🙋 ICH HAB NOCH NIE · ${local?g.idx+1:g.number}/${local?g.queue.length:g.total}</span>
 <p class="tiny">${local?safe25(g.players[g.voter].name):g.voted+' / '+g.active+' Antworten'} · ⏱ <span id="${local?'time':'clock'}"></span></p>
 <h2>${safe25(local?question().text:g.question)}</h2><p class="sub">${g.settings.anonymous?'Nur die Anzahl wird gezeigt.':'Die Auswertung zeigt eure Namen.'}</p>
 ${can?'<div class="pair42">'+btn("'A'",'Schon gemacht')+btn("'B'",'Noch nie')+'</div>'+btn('null','Passen'):'<p>✓ Antwort gespeichert. Warte auf die anderen.</p>'}
 ${g.host?'<button class="mwBtn" onclick="send(\'finish\')">Jetzt auflösen</button>':''}</div>`
}
function neverResult(g){
 const r=g.neverResult
 return `<div class="card"><span class="eyebrow">AUSWERTUNG · ${offline()?g.idx+1:g.number}/${offline()?g.queue.length:g.total}</span><h2>${safe25(offline()?question().text:g.question)}</h2>
 ${['A','B'].map(k=>`<div class="mwMix"><strong style="font-size:20px;color:${k==='A'?'#ff899e':'#8de6bd'}">${k==='A'?'Schon gemacht':'Noch nie'} · ${r[k].n}</strong><span>${r[k].names.map(safe25).join(' · ')}</span></div>`).join('')}
 <p class="tiny">${r.skip} ohne Antwort</p>${!offline()?(r.due===undefined?'':r.due?'<p>Deine freiwillige Aufgabe · '+safe25(r.task||'Ein freiwilliger Schluck.')+'</p><small>Passen ist immer okay. Berührungen nur mit Zustimmung.</small>':'<p>Du hast frei.</p>'):r.A.n?`<p>Für „Schon gemacht“ · ${safe25(r.task||'Ein freiwilliger Schluck.')}</p><small>Passen ist immer okay. Berührungen nur mit Zustimmung.</small>`:''}
 ${offline()||g.host?`<button class="btn" onclick="${offline()?'nextQuestion()':"send('next')"}">Weiter →</button>`:'Der Gastgeber geht weiter.'}</div>`
}
function ballot(g){
 if(offline()&&!g.pollReady)return handoff(g.players[g.poll.length].name,'Nächstes Spiel wählen','Kit.cast25()')
 const options=offline()?g.mixQueue:g.ballot.options
 const ready=offline()||!g.ballot.voted&&g.players.some(p=>p.active&&p.id===me?.id)
 return `<div class="card"><span class="eyebrow">PARTY-MIX · ABSTIMMUNG</span><h2>Was spielen wir jetzt?</h2>
 <p class="tiny">${offline()?safe25(g.players[g.poll.length].name):g.ballot.count+' Stimmen · ⏱ <span id="clock"></span>'} · Bei Gleichstand entscheidet das Los.</p>
 ${ready?options.map(m=>`<button class="btn secondary" onclick="Kit.cast25('${m}')">${titles[m]}</button>`).join(''):'Warte auf das Ergebnis …'}</div>`
}
function cast25(m){
 if(!offline())return send('elect',{mode:m})
 if(!m)S.pollReady=true
 else{
  S.poll.push(m);S.pollReady=false
  if(S.poll.length===S.players.length){S.chosen=Party.elect(S.mixQueue,S.poll);S.poll=[];return newRound()}
 }
 save();render()
}
let run25
function readyDuel(){
 const local=offline(),g=local?S:state,d=g.duel
 if(!d)return
 if(local){d.started=true;save();render()}
 else send('duel25',{token:d.token,ready:true})
}
function guide(g,d,local,player){
 const [title,one,two,three]={
  reaction:['Reaktion','Tippe auf „Versuch starten“. Das Feld wird rot.','Warte auf Grün und „JETZT!“. Dann tippe einmal. Wer vorher tippt, hat einen Fehlstart.','Die kürzere Reaktionszeit gewinnt.'],
  click:['Klickduell','Lege einen Finger über das große Feld. „Versuch starten“ startet die fünf Sekunden.','Tippe dann so oft wie möglich auf dasselbe Feld. Der erste Starttipp zählt noch nicht.','Nach fünf Sekunden stoppt das Spiel. Die meisten Tipps gewinnen.'],
  time:['Zeitgefühl','Dein Ziel sind '+d.goal+' Sekunden. Mit „Versuch starten“ läuft die Zeit unsichtbar.','Zähle im Kopf. Tippe auf „Stopp“, sobald du glaubst, dass die Zeit um ist.','Wer näher an '+d.goal+' Sekunden liegt, gewinnt. Zu früh und zu spät zählen gleich.'],
  memory:['Farbfolge','Nach „Versuch starten“ siehst du sieben Farbpunkte für vier Sekunden. Merke sie dir von links nach rechts.','Danach erscheinen vier Tasten. Tippe die sieben Farben in derselben Reihenfolge. Eine Farbe kann mehrfach vorkommen.','Jede richtige Position gibt einen Punkt. Wer mehr Punkte hat, gewinnt.'],
  sign:['Stein, Schere, Papier','Wähle verdeckt ein Zeichen. Beide Entscheidungen werden gemeinsam aufgedeckt.','Stein schlägt Schere, Schere schlägt Papier und Papier schlägt Stein. Gleiche Zeichen geben keinen Punkt.','Wer zuerst zwei Punkte hat, gewinnt das Duell.']
 }[d.kind]
 const ready=d.ready||[],waiting=d.pair.filter(p=>!ready.includes(p.id))
 const name=p=>safe25(p.name)
 return `<section class="card guide4"><div class="eyebrow">${d.bonus?'⚡ Bonusduell':'Duell '+d.no+' / '+Party.count(g)}</div>
 <h2>${title}</h2><div class="versus42">${d.pair.map(x=>'<span>'+name(x)+'</span>').join('<b>VS</b>')}</div>
 ${[one,two,three].map((x,i)=>`<div class="step42"><b>${i+1}</b><div>${x}</div></div>`).join('')}
 <p class="tiny">${local?'Ihr spielt nacheinander. Gib das Handy zuerst an '+name(d.pair[0])+'.':(player?'':'Du schaust zu. ')+'Noch nicht bereit · '+waiting.map(name).join(', ')}</p>
 ${local||player&&!ready.includes(player.id)?'<button class="btn" onclick="Kit.readyDuel()">'+(local?'Verstanden · zum Duell':'Ich bin bereit')+'</button>':''}
 ${local||g.host?'<button class="btn secondary" onclick="Kit.attempt(true)">Duell überspringen</button>':''}</section>`
}

function battle(g){
 const d=g.duel,local=offline(),done=d.tie||d.loser
 const player=local?d.pair[Object.keys(d.scores).length]:d.pair.find(p=>p.id===me?.id)
 if(!done&&!d.started)return guide(g,d,local,player)
 const intro={sign:'Stein, Schere, Papier · Wer zuerst zweimal gewinnt, holt das Duell.',memory:'Gedächtnis · Merke dir sieben Farben und tippe sie in der richtigen Reihenfolge an. Jeder Treffer zählt.',reaction:'Reaktion · Tippe erst bei Grün. Zu früh zählt als Fehlstart.',click:'Klickduell · Tippe fünf Sekunden lang so oft du kannst.',time:'Zeitgefühl · Stoppe nach '+d.goal+' Sekunden. Die kleinste Abweichung gewinnt.'}
 let body=`<span class="eyebrow">${d.bonus?'⚡ BONUSDUELL':'⚔️ DUELL · '+d.no+'/'+Party.count(g)}</span><h2>${d.pair.map(p=>safe25(p.name)).join(' vs. ')}</h2><p class="sub">${intro[d.kind]}</p>`
 const signs=['✊ Stein','📄 Papier','✌️ Schere']
 if(d.previous)body+=`<div class="mwMix">${d.previous.map(i=>signs[i]).join(' · ')}<span>Stand ${d.points.join(' zu ')}</span></div>`
 if(done){
  body+=d.pair.map(p=>`<p style="font-size:21px;color:${d.tie?'#ffe19b':d.loser.id===p.id?'#ff879e':'#78e6af'}">${safe25(p.name)} · ${d.scores[p.id]===60000?(d.kind==='reaction'?'Fehlstart':'Zeit abgelaufen'):d.scores[p.id]+(d.kind==='sign'?' Siege':d.kind==='memory'?' / 7':d.kind==='click'?' Tipps':d.kind==='time'?' ms daneben':' ms')}</p>`).join('')
  if(d.handicap)body+='<p class="tiny">Die Sonderwertung entscheidet dieses Duell. Oben seht ihr die gespielten Werte.</p>'
  if(d.tie)body+='<h2>Gleichstand · Beide frei!</h2>'
  else{
   if(Decks.sportCards.has(d.items[d.index]))body+=sport26(d.pair.map(p=>p.name))
   body+=`<h2 style="color:#ff879e">${safe25(d.loser.name)} verliert</h2>${local?drawWheel(d.items):wheelSvg(d.items)}<h2 id="duelPrize" hidden>${safe25(d.items[d.index])}</h2><p class="tiny">Freiwillig · Passen ist immer möglich.</p>`
   requestAnimationFrame(()=>{
    const rotor=$('#spinRotor,#wheelRotor'),prize=$('#duelPrize')
    if(!rotor||!prize)return
    const ms=Math.max(0,Math.min(2900,2900-((local?Date.now():g.serverTime)-d.at)))
    const end=1800-(d.index+.5)*360/d.items.length
    rotor.style.transform='rotate('+end+'deg)'
    if(ms&&!document.documentElement.classList.contains('mwStill'))rotor.animate([{transform:'rotate(0deg)'},{transform:'rotate('+end+'deg)'}],{duration:ms,easing:'cubic-bezier(.15,.7,.15,1)'})
    setTimeout(()=>{prize.hidden=false},ms)
   })
  }
 }else if(player&&(!d.sent||local)){
  body+=`<p>${local?'Handy an ':''}<strong>${safe25(player.name)}</strong></p><button class="btn" style="min-height:110px;touch-action:manipulation" id="pad25" onclick="Kit.attempt()">Versuch starten</button>`
  if(d.kind==='sign'){
    body=body.slice(0,body.lastIndexOf('<button'))
    body+=signs.map((label,i)=>`<button class="btn secondary move25" onclick="Kit.attempt(false,${i})">${label}</button>`).join('')
  }
  requestAnimationFrame(()=>{if(run25?.token===d.token)run25.paint()})
 }else body+='<p>Warte auf beide Versuche …</p>'
 if(local||g.host)body+=`<button class="btn secondary" onclick="Kit.attempt(true)">${done?'Weiter →':'Duell überspringen'}</button>`
 return '<div class="card" style="text-align:center">'+body+'</div>'
}
function attempt(next=false,choice){
 const local=offline(),g=local?S:state,d=g.duel
 if(!d)return
 if(next){
  if(!d.tie&&!d.loser&&!confirm('Duell überspringen?'))return
  run25=null
  return local?after25():send('duel25',{token:d.token,next:true})
 }
 if(!d.started)return
 if(run25?.token===d.token)return run25.press?.(choice)
 const id=local?d.pair[Object.keys(d.scores).length].id:me.id
 const start=performance.now(),kind=d.kind
 let green=0,n=0,step=0
 const colors=['🔴','🔵','🟢','🟡']
 const sequence=Array.from({length:7},()=>Math.floor(Math.random()*4))
 if(kind==='sign'){run25={token:d.token};return finish(choice)}
 function memoryPad(){
  const pad=$('#pad25')
  if(!pad)return
  const wrapper=document.createElement('div')
  wrapper.id='pad25'
  wrapper.innerHTML=green?`<p>Farbe ${step+1} von 7</p><div class="mwGrid">${colors.map((c,i)=>`<button class="btn secondary move25" onclick="Kit.attempt(false,${i})">${c}</button>`).join('')}</div>`:`<p style="font-size:clamp(18px,5vw,25px)">${sequence.map(i=>colors[i]).join('')}</p><p>Vier Sekunden zum Einprägen …</p>`
  pad.replaceWith(wrapper)
 }
 function paint(){
  if(kind==='memory')return memoryPad()
  const pad=$('#pad25')
  if(!pad)return
  pad.textContent=kind==='time'?'Stopp':kind==='reaction'?green?'JETZT!':'Warten …':'Tippen · '+n
  pad.style.background=kind==='reaction'&&!green?'#ff939a':'#82e5b3'
 }
 function finish(value){
  if(run25?.token!==d.token)return
  run25=null
  if(local){if(S!==g||g.duel!==d||g.phase!=='battle')return;Party.score(g,d,id,value);save();render()}
  else if(state?.duel?.token===d.token){
   document.querySelectorAll('#pad25,.move25').forEach(el=>{el.style.pointerEvents='none'})
   send('duel25',{token:d.token,score:value})
  }
 }
 function press(pick){
  if(kind==='memory'){
   if(!green||!Number.isInteger(pick))return
   if(sequence[step++]===pick)n++
   return step===7?finish(n):paint()
  }
  const ms=performance.now()-start
  if(kind==='click'){if(ms<5000)n++;paint()}
  else finish(kind==='reaction'?green?Math.round(performance.now()-green):60000:Math.round(Math.abs(ms-d.goal*1000)))
 }
 run25={token:d.token,press,paint};paint()
 if(kind==='memory')setTimeout(()=>{if(run25?.press===press){green=1;paint()}},4000)
 if(kind==='reaction')setTimeout(()=>{if(run25?.press===press){green=performance.now();paint();buzz(30)}},1300+Math.random()*3000)
 setTimeout(()=>{if(run25?.press===press)finish(['click','memory'].includes(kind)?n:60000)},kind==='click'?5000:20000)
}

const starKey='mw-general-stars-v1'
function preferences(){
 try{return Decks.preferences({...JSON.parse(localStorage.getItem(starKey)),recent:history25()})}catch{return Decks.preferences()}
}
Decks.local=preferences
function catalogue(){
 const d=box('Allgemeine Sammlung')
 d.classList.add('mwCatalog')
 d.addEventListener('close',()=>{if((offline()?S:state)?.settings.cat==='stars')render()},{once:true})
 const head=document.createElement('div')
 head.className='mwHead'
 head.append(d.querySelector('h2'),d.querySelector('button'))
 d.querySelector('.mwTag').replaceWith(head)
 const root=d.querySelector('section')
 let age='16',starsOnly=false,limit=24
 const pref=preferences()
 const games={duel:'Duell',roulette:'Risiko-Roulette',never:'Ich hab noch nie',drink:'Trinkrad · 18+',tod:'Wahrheit oder Pflicht',who:'Wer würde eher?',majority:'Mehrheit oder Minderheit',chaos:'Countdown-Chaos & Risiko-Roulette',fate:'Schicksalsrad'}
 const labels={warm:'Einsteiger',sport:'Sportduelle',truth:'Wahrheit',dare:'Pflicht',mix:'Alle',party:'Party',flirt:'Flirt',group:'Gruppenflirts',hot:'Hardcore',group18:'Gruppenaufgaben',solo18:'Solo-Aufgaben'}
 const entries=Decks.catalog
 const count=(a)=>entries.filter(x=>x.age===a).length
 root.innerHTML=`
 <div class="mwFilters">
 <div class="mwTabs" role="group" aria-label="Altersbereich">
 ${[['16','16+'],['18','18+'],['all','Rad']].map(([id,label])=>`<button data-age="${id}" aria-pressed="${age===id}">${label} <small>${count(id)}</small></button>`).join('')}
 </div>
 <select aria-label="Spiel" class="mwPick"></select>
 <select aria-label="Kartenkategorie" class="mwPick"></select>
 <div class="mwSearch"><input type="search" autocomplete="off" placeholder="Karten durchsuchen" aria-label="Karten durchsuchen"><button aria-label="Nur Favoriten" aria-pressed="false">★</button></div>
 </div>
 <details><summary>★ Favoriten <span></span></summary>
 <p>Wie viel mehr Gewicht soll eine markierte Karte beim Ziehen bekommen?</p>
 <div class="mwTabs" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr))">${[0,30,50,90,100].map(n=>`<button data-weight="${n}" aria-pressed="${pref.boost===n}">${n?'+'+n+' %':'Gleich oft'}</button>`).join('')}</div>
 <p>Bei +100 % hat jede markierte Karte doppelte Chancen gegenüber einer normalen Karte bei der ersten Ziehung. Die Auswahl gilt für dieses Handy. Online zählen bei gemeinsamen Ziehungen die Sterne des Gastgebers. Ein fertiges Rad dreht sich fair. Sterne hier sind ohne PIN sichtbar.</p></details>
 <div class="mwSummary" role="status"></div><div class="mwResults"></div><button class="more">Weitere anzeigen</button>`
 const [game,category]=root.querySelectorAll('select')
 const search=root.querySelector('input'),only=root.querySelector('.mwSearch button'),results=root.querySelector('.mwResults'),more=root.querySelector('.more')
 const add=(select,value,text)=>select.add(new Option(text,value))
 function saveStars(){
  try{localStorage.setItem(starKey,JSON.stringify({ids:[...pref.ids],boost:pref.boost}))}
  catch{alert('Favoriten konnten nicht gespeichert werden.');return}
  window.dispatchEvent(new Event('mw-stars'))
 }
 function matches(e,m){
   if(m==='tod')return e.tod
   if(e.age==='18'&&['chaos','roulette','duel','fate'].includes(m))return Decks.decks[m].hot.includes(e.text)
   return e.mode===m||m==='roulette'&&e.mode==='chaos'&&!e.tags.includes('warm')
  }
 function gamesForAge(){
  const previous=game.value
  game.replaceChildren()
  if(age==='all'){for(const k of ['fate','drink'])add(game,k,games[k]+' · '+Decks.pools[k].length)}
  else{
   add(game,'','Alle Spiele · '+count(age))
   for(const m of ['never','who','majority','chaos','roulette','duel','fate','tod']){
    const n=entries.filter(x=>x.age===age&&matches(x,m)).length
    if(n)add(game,m,(m==='roulette'?'Risiko-Roulette':m==='chaos'?'Countdown-Chaos':games[m])+' · '+n)
   }
   if([...game.options].some(o=>o.value===previous))game.value=previous
  }
  game.disabled=false
  categories()
 }
 const scope=()=>entries.filter(e=>e.age===age&&(!game.value||matches(e,game.value)))
 function categories(){
  const list=scope()
  category.replaceChildren()
  add(category,'','Alle Kategorien · '+list.length)
  for(const key of ['warm','sport','truth','dare','party','locker','flirt','group','hot','group18','solo18']){
   if(!['warm','sport'].includes(key)&&game.value&&(['truth','dare'].includes(key)!==(game.value==='tod')))continue
   const n=list.filter(e=>e.tags.includes(key)).length
   if(n)add(category,key,(key==='locker'?'Locker':labels[key])+' · '+n)
  }
  category.hidden=age==='all'
  reset()
 }
 function normalize(s){return s.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ß','ss')}
 function show(){
  const terms=normalize(search.value).trim().split(/\s+/)
  const list=scope().filter(e=>(!category.value||e.tags.includes(category.value))&&(!starsOnly||pref.ids.has(e.id))&&terms.every(t=>normalize(e.text).includes(t)))
  const n=list.filter(e=>pref.ids.has(e.id)).length
  root.querySelector('summary span').textContent=pref.boost?'· +'+pref.boost+' % Gewicht':'· gleiches Gewicht'
  root.querySelector('.mwSummary').textContent=list.length?list.length+' Treffer   ·   '+n+' mit Stern':starsOnly?'Hier sind noch keine Favoriten.':'Keine Treffer. Ändere die Suche oder den Filter.'
  results.replaceChildren()
  for(const e of list.slice(0,limit)){
   const row=document.createElement('article')
   row.className='mwItem'
   const star=document.createElement('button')
   const marked=pref.ids.has(e.id)
   star.textContent=marked?'★':'☆';star.dataset.card=e.id
   star.setAttribute('aria-label',marked?'Aus Favoriten entfernen':'Als Favorit markieren')
   star.setAttribute('aria-pressed',String(marked))
   row.append(star)
   const meta=document.createElement('small')
   meta.textContent=(age==='all'?(e.mode==='drink'?'18+ · Trinkrad':'Schicksalsrad'):age+'+ · '+e.tags.map(k=>k==='locker'?'Locker':labels[k]).join(' · '))
   row.append(meta)
   for(const line of e.text.split('\n')){
    const text=document.createElement('div');text.textContent=line;row.append(text)
   }
   const caption=document.createElement('p');caption.textContent=(e.age==='18'&&['chaos','roulette','duel','fate'].includes(e.mode)?(e.id.startsWith('extra46-')?(e.mode==='chaos'?'Countdown-Chaos':games[e.mode]):'Countdown-Chaos · Risiko-Roulette · Duell · Schicksalsrad'):e.mode==='chaos'&&e.tags.includes('warm')?'Countdown-Chaos':games[e.mode])+(e.tod&&e.mode!=='tod'?' · Wahrheit oder Pflicht':'')+(e.tags.includes('locker')?' · Schicksalsrad (Mini-Challenge)':'')
   row.append(caption);results.append(row)
  }
  more.hidden=list.length<=limit
  more.textContent='Weitere '+Math.max(0,Math.min(24,list.length-limit))+' anzeigen'
 }
 function reset(){limit=24;show();d.scrollTop=0}
 root.querySelectorAll('[data-age]').forEach(btn=>btn.onclick=()=>{
  age=btn.dataset.age;search.value=''
  root.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  gamesForAge()
 })
 root.querySelectorAll('[data-weight]').forEach(btn=>btn.onclick=()=>{
  pref.boost=Number(btn.dataset.weight)
  root.querySelectorAll('[data-weight]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  saveStars();show()
 })
 only.onclick=()=>{starsOnly=!starsOnly;only.setAttribute('aria-pressed',String(starsOnly));reset()}
 results.onclick=event=>{
  const id=event.target.dataset.card
  if(!id)return
  pref.ids.has(id)?pref.ids.delete(id):pref.ids.add(id)
  saveStars();const top=d.scrollTop;show();d.scrollTop=top
  results.querySelector('[data-card="'+id+'"]')?.focus({preventScroll:true})
 }
 game.onchange=categories;category.onchange=search.oninput=reset
 more.onclick=()=>{const top=d.scrollTop;limit+=24;show();d.scrollTop=top}
 gamesForAge()
}
function starPayload(){
 const p=preferences()
 return {ids:[...p.ids],boost:p.boost,recent:Object.fromEntries(p.recent)}
}

const bag={}
function wheelChoice(settings,host,solo=false){
 const key=solo?'singleWheel':'penaltyWheel'
 const selected=settings[key]||(solo?'fate':'task')
 const options={...(solo?{hot:'18+ Only',warm:'🌱 Einsteiger · 16+ · 50'}:{}),...(!solo?{task:'Aufgabenrad'}:{}),fate:'Schicksalsrad',drink:'Trinkrad · 18+'}
 const label=solo?'Rad auswählen':'Rad nach dem Spiel'
 return `<details class="card compact-card" data-fold4="wheel"><summary>${label} · ${options[selected]}</summary><label class="mwField">${label}
 ${host?`<select class="mwPick" aria-label="${label}" onchange="Kit.set('${key}',this.value)">${Object.entries(options).map(([v,t])=>`<option value="${v}" ${v===selected?'selected':''}>${t}</option>`).join('')}</select>`:`<strong>${options[selected]}</strong>`}</label>
 ${selected==='hot'?'<p class="tiny">12 Aufgaben aus dem 18+-Stapel.</p>':selected==='warm'?'<p class="tiny">12 aus 50 lockeren Aufgaben pro Dreh.</p>':selected==='drink'?'<p class="tiny">12 aus 30 Trinkfeldern pro Dreh. Links, rechts und gegenüber gelten aus Sicht der Person am Rad. Alle dürfen passen.</p>':selected==='fate'?`<p class="tiny">Ihr spielt mit den Feldern eures normalen Schicksalsrads.</p>${host?`<button class="mwBtn" onclick="${offline()?'openOfflineFateEditor':'openFateEditor'}()">Rad bearbeiten / mischen</button>`:''}`:'<p class="tiny">Das Rad zieht eine Aufgabe für die Person, die verliert.</p>'}
 </details>`
}
const games4={
 who:['Wer würde eher?','#c399ff','?','Wählt die Person, die am besten zur Frage passt.'],
 majority:['Mehrheit oder Minderheit','#50e7df','A B','Entscheidet euch für A oder B. Die Mehrheit gewinnt.'],
 never:['Ich hab noch nie','#ffab65','!','Verratet, was ihr schon einmal gemacht habt.'],
 tod:['Wahrheit oder Pflicht','#ff92c7','♥','Beantworte eine Frage oder stelle dich einer Aufgabe.'],
 roulette:['Risiko-Roulette','#ffd461','✸','Deckt reihum Felder auf. Eins ist die Niete.'],
 chaos:['Countdown-Chaos','#ff8288','◷','Gebt weiter, bevor die geheime Zeit abläuft.'],
 fate:['Schicksalsrad','#d9a1ff','✺','Dreht das Rad und seht, was euch erwartet.'],
 duel:['Duelle','#86bcff','⚔','Zwei spielen gegeneinander. Die Regeln seht ihr vorher.'],
 mix:['Party-Mix','#82f3ce','⤨','Mischt bis zu acht Partyspiele oder stimmt über das nächste ab.'],
 farben:['Farbchaos','#ff96d2','+4','Legt die passende Farbe oder den passenden Wert.'],
 rang:['Arschloch','#6de9b2','♠','Legt gleich viele Karten mit höherem Wert.'],
 bus:['Busfahrer','#7baeff','▲','Spielt die Pyramide, dann fährt eine Person den Bus.'],
 finger:['Finger-Auswahl','#bb9bff','◎','Legt eure Finger aufs Display. Einer wird ausgelost.'],
 tabu:['Sag’s anders!','#7cf2ca','…','Erklärt Begriffe im Team und vermeidet die verbotenen Wörter.']
}
const examples42={
 who:'Wer würde eher spontan einen Roadtrip starten?',
 majority:'A · Sonnenaufgang oder B · Sonnenuntergang?',
 never:'Ich habe noch nie einen Flug verpasst.',
 tod:'Wahrheit · Was war dein mutigster Moment?',
 chaos:'Anna hat das Handy. Schnell an Ben weitergeben!',
 roulette:'Du öffnest Feld 3. Sicher! Jetzt ist Ben dran.',
 fate:'Das Rad stoppt. Das markierte Feld gilt.',
 duel:'Reaktionsduell · Erst bei Grün tippen!',
 mix:'Erst abstimmen, dann ein Duell, danach das Rad.'
}
function art42(m){
 if(!examples42[m])return icon4(m)
 const t=games4[m][1],dark='#20193a',a='#ffca71',b='#82f2d9',pink='#ff91c7'
 const label=(x,y,v,c=dark,n=21)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="system-ui,sans-serif" font-weight="950" font-size="${n}">${v}</text>`
 const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const card=(x,y,c,v,rot,cl='')=>`<g transform="rotate(${rot} ${x} ${y})"><g class="${cl}"><rect x="${x-16}" y="${y-22}" width="32" height="44" rx="7" stroke="${dark}" stroke-width="2" fill="${c}"/>${label(x,y+7,v)}</g></g>`
 const player=(x,c)=>disc(x,44,12,c)+disc(x,42,4,dark)+`<path d="M${x-7} 52q7-13 14 0" fill="${dark}"/>`
 let picture=''
 switch(m){
 case 'who':picture=player(17,a)+player(63,pink)+player(40,t)+'<g class="float42">'+disc(40,18,14,'white')+label(40,26,'?')+'</g>';break
 case 'majority':picture=card(24,36,t,'A',-13,'float42')+card(56,36,a,'B',13,'slow42');break
 case 'never':picture=card(27,36,t,'!',-15)+card(51,34,b,'✓',12,'float42');break
 case 'tod':picture=card(26,35,'#c7abff','?',-14,'slow42')+card(53,34,pink,'♥',14,'float42');break
 case 'roulette':picture=Array.from({length:9},(_,i)=>`<rect x="${12+i%3*20}" y="${6+Math.floor(i/3)*20}" width="17" height="17" rx="5" fill="${i===4?t:'#665788'}" />`).join('')+'<g class="pulse42">'+label(40,40,'?',dark,16)+'</g>';break
 case 'chaos':picture='<path d="M41 25Q45 0 59 12" fill="none" stroke="#ffe0a6" stroke-width="4"/>'+disc(38,40,25,t)+disc(38,40,19,dark)+label(38,48,'!',t,24)+'<g class="pulse42">'+label(60,20,'✦',a,24)+'</g>';break
 case 'fate':picture=disc(40,36,31,'#fff0c2')+'<g class="rotate42">'+Array.from({length:8},(_,i)=>`<path d="M40 36V8A28 28 0 0 1 59.8 16.2Z" transform="rotate(${45*i} 40 36)" fill="${[pink,a,b,'#9886ff'][i%4]}"/>`).join('')+'</g>'+disc(40,36,8,dark)+disc(40,36,4,'white')+'<path d="M32 2H48L40 18Z" fill="#fff" stroke="#271837" stroke-width="2"/>';break
 case 'duel':picture=disc(23,36,19,t)+disc(57,36,19,pink)+disc(40,36,18,dark)+'<g class="pulse42">'+label(40,43,'VS','white',18)+'</g>';break
 case 'mix':picture=card(23,38,a,'?',-22,'float42')+card(57,38,pink,'♥',22,'slow42')+card(40,31,b,'✦',0);break
 }
 return `<svg class="art42" viewBox="0 0 80 72" width="72" height="65" aria-hidden="true">${picture}</svg>`
}

function icon4(m){
 const [,t,g]=games4[m]
 return `<svg width="48" height="48" viewBox="0 0 52 52" aria-hidden="true" style="flex:none"><rect x="7" y="9" width="31" height="38" rx="8" fill="${t}" opacity=".36" transform="rotate(-16 23 28)"/><g transform="rotate(8 29 24)"><rect x="12" y="4" width="33" height="41" rx="8" fill="${t}"/><path d="M17 11h7M33 38h7" stroke="#181332" stroke-width="2.4" stroke-linecap="round"/><text x="28.5" y="32" fill="#181332" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="${g.length>1?15:23}">${g}︎</text></g></svg>`
}
function theme4(g){
 const m=g?.mode||'home'
 document.body.dataset.game=m
 document.body.dataset.step=g?.phase||'welcome'
 document.body.style.setProperty('--tone',games4[m]?.[1]||'#ffda89')
 if(!g||!['setup','lobby'].includes(g.phase)||!offline()&&!g.host)document.getElementById('games4')?.close()
}
function game4(m,host=true){
 const [title,,sign,desc]=games4[m]
 return `<button class="game4" ${host?'onclick="Kit.games()"':'disabled'}>${art42(m)}<span><b>${title}</b><small>${desc}</small></span>${host?'<strong>Ändern ›</strong>':''}</button>`
}
function games(){
 const g=offline()?S:state
 const dialog=document.createElement('dialog')
 dialog.className='pick40';dialog.id='games4'
 const group=(title,keys)=>`<h3>${title}</h3><div class="tile40">${keys.map(m=>`<button style="--tile:${games4[m][1]}" aria-pressed="${m===g.mode}" onclick="this.closest('dialog').close();Kit.mode4('${m}')">${art42(m)}<span>${games4[m][0]}</span></button>`).join('')}</div>`
 dialog.innerHTML='<div class="row"><h2>Spiel auswählen</h2><button class="mwBtn" aria-label="Schließen" onclick="this.closest(\'dialog\').close()">✕</button></div>'+group('Partyspiele',['mix',...Party.modes])+(offline()?group('Auf einem Handy',['finger','tabu']):group('Kartenspiele',['farben','rang','bus']))
 document.body.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal()
}
function mode4(m){
 if(offline()){if(S.mode!==m)changeMode(m)}
 else if(state?.phase==='lobby'&&state.host&&state.mode!==m)send('mode',{mode:m})
}
function display4(){
 if(navigator.standalone||matchMedia('(display-mode:standalone)').matches)return ''
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
 const advice=apple?'In Safari im Seitenmenü „Symbolleiste ausblenden“ wählen. Für den nächsten Abend über Teilen zum Home-Bildschirm hinzufügen und dort öffnen.':'Für mehr Platz über das Browsermenü als App installieren und über das App-Symbol starten.'
 return document.fullscreenEnabled?'<button class="mwBtn full40" onclick="Kit.full4()">⛶ Vollbild</button>':'<details class="full40"><summary>⛶ Mehr Platz</summary><p class="tiny">'+advice+'</p></details>'
}
async function full4(){
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Öffne das Spiel für mehr Platz über das App-Symbol.')}
}
function source4(m,s,host=true){
 const n=Party.count({settings:s}),task=['chaos','roulette'].includes(m)
 const src=s.source||'auto',cat=s.cat||'mix',d=Decks.decks[m]
 const help=`<button class="link40" onclick="Kit.tutorial('${m}',undefined,true)">? Spielregeln</button>`
 if(['tabu','finger'].includes(m))return help
 const row=`<div class="bar40">${help}${m==='mix'?'':host?`<select aria-label="Durchgänge" onchange="Kit.set('turnCount',Number(this.value))">${Party.lengths.map(i=>`<option value="${i}" ${n===i?'selected':''}>${i} Durchgänge</option>`).join('')}</select>`:'<small>'+n+' Durchgänge</small>'}</div>`
 let more=extras(m,s,host)
 if(!offline()&&host)more=more.replace(/<\/details>(<\/div>)?$/, '<div class="tools40"><button onclick="openGameSettings()">Spielzeiten</button><button onclick="Night.options()">Timer &amp; Rollen</button></div></details>$1')
 if(['mix','tod','fate','duel'].includes(m))return row+(m==='duel'?'':sourceFields(m,s,host).replace(/<button class="mwBtn" onclick="Kit.tutorial[^>]*>[^<]+<\/button>/g,''))+more
 const wheel=task?wheelChoice(s,host):''
 if(task&&Party.special({mode:m,settings:s}))return row+wheel+more
 const modeNames={auto:'Zufällig',both:'Eigene + Mix',own:'Eigene'}
 const labels={mix:'16+ Mix',warm:'Einsteiger',all18:'Alles-Mix 18+',party:task?'Locker 16+':'Party 16+',flirt:'Flirt 16+',group:'Gruppenflirt 16+',hot:'18+ Only',solo18:'Solo 18+',group18:'Gruppe 18+',groups18:'Alle Gruppen 18+',stars:'★ Nur Favoriten'}
 const keys=Object.keys(labels).filter(k=>d[k]||k==='stars'&&src==='auto')
 const btn=(key,k,txt,on)=>`<button aria-pressed="${on}" onclick="Kit.set('${key}','${k}')">${txt}</button>`
 const fav=cat==='stars',need=task?12:n,stars=host&&fav?Decks.liked(m).length:0
 const details=keys.filter(k=>!['mix','warm','all18','hot'].includes(k))
 const choices=['mix','warm','all18','hot'].map(k=>btn('cat',k,labels[k],cat===k)).join('')
 const info=src==='own'?(task?'Jede Person schreibt eine Aufgabe. Freie Felder füllen wir mit lockeren Aufgaben.':'Eine Eingabe pro Person. Freie Plätze werden mit Partyfragen ab 16 gefüllt.'):fav?host?stars+' Favoriten · '+(stars<need?'Mindestens '+need+' nötig.':'Bereit zum Spielen.'):'Favoriten der Spielleitung':(src==='both'?'Eine Eingabe pro Person. Wir ergänzen aus der gewählten Kategorie. ':'')+(d[cat]?.length||0)+' Karten · '+(cat==='groups18'?'Gruppenaufgaben aus 16+ und 18+':cat==='all18'?'Von Einsteiger bis Hardcore':labels[cat])
 return row+wheel+`<section class="card choose40"><h3>${task?'Aufgaben fürs Rad':'Woher kommen die Fragen?'}</h3>${host?`<div class="seg40">${Object.keys(modeNames).map(k=>btn('source',k,modeNames[k],src===k)).join('')}</div>
 ${src!=='own'?`<div class="seg40 cats40">${choices}</div><details data-fold4="more"><summary>${details.includes(cat)?labels[cat]+' · ändern':'Mehr Auswahl'}</summary><div class="seg40 other40">${details.map(k=>btn('cat',k,labels[k],cat===k)).join('')}</div></details>`:''}`:'<b>'+modeNames[src]+'</b>'}
 <p class="tiny">${info}</p>${fav&&host?'<button class="mwBtn" onclick="Kit.catalogue()">★ Favoriten bearbeiten</button>':''}
 ${src!=='own'&&['all18','hot','group18','groups18','solo18','stars'].includes(cat)?'<small>18+ · Passen ist immer möglich. Kontakt nur mit Zustimmung.</small>':''}</section>`+more
}

function sourceFields(m,s,host=true){
 const src=s.source||'own',cat=s.cat||'mix'
 const opts=(obj,val)=>Object.entries(obj).map(([id,t])=>`<option value="${id}" ${val===id?'selected':''}>${t}</option>`).join('')
 const modes={own:'Selbst schreiben',auto:'Zufällig ziehen',both:'Eigene + Vorschläge'}
 const stacks=Decks.decks[m]||{}
 const labels={warm:'🌱 16+ · Einsteiger',all18:'18+ · Alles-Mix inkl. Einsteiger',mix:'16+ · Mix',party:['roulette','chaos'].includes(m)?'16+ · Locker':'16+ · Party',flirt:'16+ · Flirt',group:'💞 16+ · Nur Gruppenflirts',hot:['chaos','roulette'].includes(m)?'18+ · Hardcore-Mix':'18+ · Hardcore',solo18:'18+ · Nur Solo-Aufgaben',group18:'🔥 18+ · Nur Gruppenaufgaben'}
 const cats=Object.fromEntries(Object.keys(labels).filter(k=>stacks[k]).map(k=>[k,labels[k]+' · '+stacks[k].length]))
 const isTask=['chaos','roulette'].includes(m)
 const help=`<button class="mwBtn" onclick="Kit.tutorial('${m}',undefined,true)">? So geht’s</button>`
 const wheel=isTask?wheelChoice(s,host):''
 if(isTask&&['drink','fate'].includes(s.penaltyWheel))return wheel+help
 if(m==='tod'||m==='mix'){
  const list=s.rotation||Party.modes
  const picker=(label,key,values,value)=>`<label class="mwField">${label}${host?`<select class="mwPick" aria-label="${label}" onchange="Kit.set('${key}',${key==='randomTurn'?"this.value==='yes'":"this.value"})">${opts(values,value)}</select>`:`<strong>${values[value]}</strong>`}</label>`
  const level=cat==='warm'?'all':s.level||'all'
  const counts=kind=>{const key=Decks.todKey(kind,cat);return Decks.decks.tod[key].filter((_,i)=>level==='all'||Decks.tier(key,i)===level).length}
  return `<div class="card compact-card">
  ${m==='mix'?`<details data-fold4="games"><summary>${list.length===8?'Alle 8 Partyspiele':list.length+' von 8 Spielen'} · ändern</summary>${host&&list.length<8?'<button class="mwBtn" onclick="Kit.set(\'rotation\',Party.modes.slice())">Alle auswählen</button>':''}<div class="mwGrid">${Party.modes.map(id=>`<button class="mwChip" aria-pressed="${list.includes(id)}" ${!host||list.length===2&&list.includes(id)?'disabled':''} onclick="Kit.set('rotation',${JSON.stringify(list.includes(id)?list.filter(x=>x!==id):[...list,id]).replaceAll('"',"'")})">${list.includes(id)?'✓ ':''}${titles[id]}</button>`).join('')}</div><p class="tiny">Mindestens zwei Spiele. Karten werden automatisch gezogen.</p></details>`:''}
  ${picker('Altersgruppe','cat',{warm:'🌱 16+ · Einsteiger',mix:'16+ Mix · inkl. Einsteiger',hot:'18+ Only',all18:'18+ · Alles-Mix inkl. Einsteiger'},['hot','all18','warm'].includes(cat)?cat:'mix')}
  ${m==='tod'||list.includes('tod')?`<details data-fold4="truth"><summary>Reihenfolge &amp; Intensität</summary>
  ${picker('Reihenfolge','randomTurn',{no:'Reihum',yes:'Zufällig · reihum gemischt'},s.randomTurn?'yes':'no')}
  ${cat==='warm'?'':picker('Intensität','level',{all:'Alle Stufen',soft:'Locker',mid:'Persönlich',bold:'Mutig'},level)}
  <p class="tiny">${counts('truth')} Fragen · ${counts('dare')} Aufgaben · Passen jederzeit möglich</p></details>`:''}
  ${cat==='hot'?'<p class="tiny">18+ Only · Nur Fragen und Aufgaben ab 18. Passen ist immer möglich.</p>':''}${help}</div>${m==='mix'&&!['warm','hot'].includes(cat)&&list.some(x=>['chaos','roulette'].includes(x))?wheelChoice(s,host):''}`
 }
 if(['tabu','finger'].includes(m))return help
 if(m==='duel')return help
 if(m==='fate')return wheelChoice(s,host,true)+help
 return wheel+`<div class="card compact-card"><span class="eyebrow">SPIELINHALTE</span>${host?`<select class="mwPick" aria-label="Inhalte" onchange="Kit.set('source',this.value)">${opts(modes,src)}</select>${src==='own'?'':`<select class="mwPick" aria-label="Kategorie" onchange="Kit.set('cat',this.value)">${opts(cats,cat)}</select>`}`:`<p>${modes[src]} · ${src==='own'?'':cats[cat]}</p>`}${src!=='own'&&['hot','group18','solo18','all18'].includes(cat)?'<p>Nur für Erwachsene. Alle dürfen passen. Körperkontakt nur nach einem klaren Ja von beiden.</p>':''}${isTask?'<p class="tiny">12 Felder pro Dreh. '+(src==='own'?'Eure Aufgaben werden mit Karten aus „Locker“ ergänzt.':'Freie Felder füllen wir aus der gewählten Kategorie.')+'</p>':''}${help}</div>`
}
function set(key,val){
 if(val==='drink'&&!confirm('Trinkrad für Erwachsene auswählen? Alle dürfen jederzeit passen.')){render();return}
 if(['hot','group18','groups18','solo18','all18','stars'].includes(val)&&!confirm('Alle sind mindestens 18 und möchten intime Fragen oder Aufgaben?')){const field=$('#names'),draft=field?.value;render();if(field&&$('#names'))$('#names').value=draft;return}
 if(offline()){
 if(key==='cat'&&['warm','hot'].includes(val)&&['roulette','chaos'].includes(S.mode))S.settings.penaltyWheel='task'
 if(key==='penaltyWheel'&&val!=='task'&&['warm','hot'].includes(S.settings.cat))S.settings.cat='mix'
 if(key==='source'&&(val==='own'||S.settings.cat==='stars'))S.settings.cat='mix'
 const names=$('#names')?.value;S.settings[key]=val;save();render();if($('#names'))$('#names').value=names
 }else send('settings',{[key]:val})
}
function suggest(m,s){
 return (s.source==='both'?`<button class="mwBtn" onclick="Kit.pick('${m}','${s.cat||'mix'}')">🎲 Vorschlag</button>`:'')+choice(m)
}
function pick(m,cat){
 const [x]=Decks.draw(m,cat,1,bag);reuse(m,m==='majority'?x:{text:x})
}
function wheel(){reuse('fate',{fields:Decks.draw('fate','mix',12,bag)})}
function keep(wheel=false){return !!$(wheel?'#mwWheelKeep':'#mwKeep')?.checked}
function todScreen(name,age,card,canPlay,canSkip,action){
 const button=(cmd,label,css='')=>`<button class="btn ${css}" onclick="${action}('${cmd}')">${label}</button>`
 const escape=s=>{const el=document.createElement('span');el.textContent=s;return el.innerHTML}
 const title=card?(card.kind==='truth'?'Wahrheit':'Pflicht'):'Wahrheit oder Pflicht?'
 const settings=offline()?S.settings:state.settings
 const tier=card?Decks.tier(Decks.todKey(card.kind,age),Decks.decks.tod[Decks.todKey(card.kind,age)].indexOf(card.text)):settings.level
 const toneLabel=({soft:'Locker',mid:'Persönlich',bold:'Mutig'})[tier]
 const wait=`<p class="sub">${escape(name)} ist dran.</p>`
 return `<div class="card mwTruth">
 <span class="eyebrow">${age==='warm'?'16+ · Einsteiger':age==='all18'?'18+ · Alles-Mix':age==='hot'?'18+ Only':'16+'} · WAHRHEIT ODER PFLICHT</span>
 <div class="tiny" style="margin-top:7px">${settings.randomTurn?'Zufallsauswahl':'Reihum'}${toneLabel?' · '+toneLabel:''}</div>
 <div class="mwWho">${escape(name)}</div>
 <h2>${title}</h2>
 ${!card?canPlay?`<div class="mwChoices">${button('truth','Wahrheit')}${button('dare','Pflicht')}</div>`:wait:
 `<p class="mwPrompt">${escape(card.text)}</p>
 ${card.extra?`<p class="tiny">${card.choose?'Wähle eine der beiden Optionen':'Zweite freiwillige Aufgabe'}</p><p class="mwPrompt">${escape(card.extra)}</p>`:''}
 ${card.until?'<div class="mwTimer" data-until="'+card.until+'"></div>':card.seconds&&canPlay?button('time',card.seconds+' Sekunden starten','secondary'):''}
 ${canPlay?button('done','Erledigt · Weiter →'):wait}`}
 ${canSkip?button('pass',canPlay?'Passen':'Zug überspringen','secondary'):''}
 <p class="tiny">Alles freiwillig. Körperkontakt nur nach einem klaren Ja von beiden. Ihr könnt jederzeit aufhören.</p>
 </div>`
}
setInterval(()=>{
 const el=document.querySelector('.mwTimer')
 if(!el)return
 const left=Math.max(0,Math.ceil((Number(el.dataset.until)-Date.now())/1000))
 countdown(el.dataset.until,'tod');const label=left?left+' s':'Zeit um'
 if(el.textContent!==label)el.textContent=label
},200)
style.textContent+=`
[data-level]{display:block;margin:10px 0 16px;font:600 14px system-ui}[data-level][hidden]{display:none}[data-level] input{width:100%;margin:8px 0 0;accent-color:#c3ff90}[data-level] output{float:right}

.mwField{display:grid;gap:4px;text-align:left;font-size:14px;color:#dacdeb;margin-top:12px}
.mwField strong{color:white;font-size:16px}
.mwGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:12px 0}
.mwGrid .mwChip,.mwStat{margin:0;padding:12px 8px;min-width:0;white-space:normal;overflow-wrap:anywhere;border-radius:15px;border:1px solid #554668;background:#30243e;color:#eee5ff;font-size:14px;font-weight:650;line-height:1.28}
.mwGrid .mwChip[aria-pressed=true]{background:#263c3c;border-color:#85dfbd;color:#b9ffda;opacity:1}
.mwStat{text-align:center;font-size:12px;color:#d4c6e7}
.mwStat b{display:block;color:#ceff94;font-size:26px;font-variant-numeric:tabular-nums}
.mwLeader{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid #ffffff20;font-size:14px;text-align:left}
.mwLeader strong{color:#ffdc94;overflow-wrap:anywhere;text-align:right}
.mwMix{font-size:13px;font-weight:650;line-height:1.6;border-left:3px solid #9bf0cf;padding:6px 12px;color:#d4fcec;background:#7fe4cb12;border-radius:0 12px 12px 0;margin:6px 0 12px}
.mwMix span{display:block;color:#d2c2e8;font-weight:400}
html.mwStill .anim-enter,html.mwStill .card,html.mwStill .vote-row,html.mwStill .btn{animation:none!important;transition:none!important}
`
function sport26(pair){
 if(!pair)return ''
 return `<div class="mwMix" role="status">${pair.length?'⚡ '+pair.map(safe25).join(' vs. '):'🌱 Allein? Probiere die Aufgabe ohne Wertung.'}<span>Freiwillig · Leichte Alternative im Sitzen: zehn Sekunden abwechselnd die Knie antippen. Wer mag, passt.</span></div>`
}
function banner(s){
 const e=s.effect,show=!['lobby','setup','ballot','battle','submit','entryHandoff','entry'].includes(s.phase)
 return (['tod','chaosPrize','prize','fateResult'].includes(s.phase)?sport26(s.match26):'')+(s.mixing&&s.phase!=='ballot'?`<div class="mwMix">🔀 Party-Mix · ${titles[s.mode]}<span>${s.settings.mixStyle==='vote'?'Ihr wählt die Reihenfolge':s.settings.mixStyle==='shuffle'?'Zufällige Einzelzüge':s.upcoming?'Danach · '+titles[s.upcoming]:'Letzter Block'}</span></div>`:'')+(show&&e?`<div class="mwMix" role="status">⚡ ${safe25(e.name)}<span>${e.text} Freiwillig.</span></div>`:'')
}
function stats(t,players){
 t=t||{}
 const area=box('Party-Statistik').querySelector('section')
 const people={...t.players}
 for(const p of players)people[p.id]??={name:p.name}
 const rows=Object.values(people)
 const keys={wins:'Siege',losses:'Niederlagen',cards:'Kartensiege',duels:'Gewonnene Duelle',bus:'Busfahrten',selected:'Stimmen erhalten',minority:'In der Minderheit',truth:'Wahrheit',dare:'Pflicht',spins:'Raddrehungen',roulette:'Nieten',chaos:'Countdown verloren'}
 const sum=k=>rows.reduce((n,p)=>n+(p[k]||0),0)
 area.innerHTML='<div class="mwGrid">'+[[t.questions,'Abstimmungen'],[t.votes,'Stimmen'],[sum('truth')+sum('dare'),'Karten erledigt'],[t.draws,'Raddrehungen']].map(([n,l])=>`<div class="mwStat"><b>${Number(n)||0}</b>${l}</div>`).join('')+'</div><div class="mwTag">WER LIEGT VORN?</div>'
 if(typeof Faces!=='undefined')Faces.awards(area,t,players)
 function line(root,label,value){
  const el=document.createElement('div'),b=document.createElement('strong')
  el.className='mwLeader';b.textContent=value;el.append(label,b);root.append(el)
 }
 for(const [k,l] of Object.entries(keys)){
  const max=Math.max(0,...rows.map(p=>p[k]||0))
  if(max)line(area,l,rows.filter(p=>p[k]===max).map(p=>p.name).join(' & ')+' · '+max)
 }
 if(!area.querySelector('.mwLeader'))line(area,'Noch keine Wertung','')
 const note=document.createElement('p');note.className='tiny';note.textContent='Aktueller Stand dieser Partie inklusive Stichwahlen. Passen zählt nicht. Tippe auf einen Namen für Details.';area.append(note)
 for(const p of rows){
  const d=document.createElement('details'),head=document.createElement('summary')
  head.style.cssText='padding:12px 0;font-weight:750;cursor:pointer;overflow-wrap:anywhere'
  head.textContent=p.name;d.append(head);area.append(d)
  for(const [k,l] of Object.entries(keys))line(d,l,String(p[k]||0))
 }
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const enabled=k=>localStorage.getItem('mw-fx-'+k)!=='off'&&(k!=='motion'||!motion.matches)
function fxToggle(key){
 localStorage.setItem('mw-fx-'+key,enabled(key)?'off':'on')
 syncFX()
 if(key==='buzz')buzz(25)
 if(key==='react'){
  $('.react19')?.remove()
  if(typeof Faces!=='undefined')effects(state)
 }
}
function syncFX(){
 document.documentElement.classList.toggle('mwStill',!enabled('motion'))
 document.querySelectorAll('[data-mwfx]').forEach(b=>{const on=enabled(b.dataset.mwfx);if(b.disabled)return;b.setAttribute('aria-pressed',String(on));b.textContent=b.dataset.label+(on?' · An':' · Aus')})
}
syncFX();motion.addEventListener?.('change',syncFX)
function fxControls(){
 return '<div class="mwGrid">'+[['motion','Animationen',motion.matches],['buzz','Vibration',!navigator.vibrate],...(typeof Faces==='undefined'?[]:[['react','Live-Reaktionen',false]])].map(([k,l,off])=>`<button class="mwChip" data-mwfx="${k}" data-label="${l}" aria-pressed="${enabled(k)&&!off}" ${off?'disabled':''} onclick="Kit.fxToggle('${k}')">${l} · ${off?k==='buzz'?'nicht verfügbar':'reduziert':enabled(k)?'An':'Aus'}</button>`).join('')+'</div>'
}
function buzz(pattern){if(!document.hidden&&enabled('buzz')&&navigator.userActivation?.hasBeenActive)try{navigator.vibrate?.(pattern)}catch{}}
let context,master
const on=()=>localStorage.getItem('mw-sound')==='on'
const volume=()=>Math.min(100,Math.max(0,Number(localStorage.getItem('mw-volume')??70)||0))
function initSound(){
 if(!on())return
 try{
  if(!context){
   context=new (window.AudioContext||window.webkitAudioContext)()
   context.onstatechange=scheduleBeeps;master=context.createGain();master.connect(context.destination)
  }
  master.gain.value=volume()/100
  if(context.state!=='running')context.resume().catch(()=>{})
 }catch{}
}
function toggle(){
 localStorage.setItem('mw-sound',on()?'off':'on')
 if(on()){if(!volume())setVolume(70);initSound();if(!activeChaos)pulse(340,940,.18,.13)}
 else if(master)master.gain.value=0
 syncSound();scheduleBeeps()
}
function syncSound(){
 document.querySelectorAll('[data-audio]').forEach(b=>{b.textContent=on()?'🔊 Ton an':'🔇 Ton aus';b.setAttribute('aria-pressed',String(on()))})
 document.querySelectorAll('[data-level]').forEach(e=>{e.hidden=!on();e.querySelector('input').value=volume();e.querySelector('output').value=volume()+' %'})
}
function setVolume(n){
 localStorage.setItem('mw-volume',String(n));initSound();syncSound()
}
function mixer(){
 return `<button data-audio aria-pressed="${on()}" class="btn secondary" onclick="Kit.toggle()">${on()?'🔊 Ton an':'🔇 Ton aus'}</button>
 <label data-level ${on()?'':'hidden'}>Lautstärke <output>${volume()} %</output><input type="range" min="0" max="100" step="5" value="${volume()}" oninput="Kit.setVolume(this.value)" onchange="Kit.pulse(380,920,.16,.12)"></label>`
}
function pulse(f,to,duration,volume,type='triangle',delay=0){
 if(!context||!on()||document.hidden)return
 try{
 const c=context,o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+duration)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.007);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.connect(g);g.connect(master);o.start(t);o.stop(t+duration+.01)
 }catch{}
}
function sfx(kind){
 if(kind==='lose'||kind==='wrong')pulse(310,68,.34,.14)
 else if(kind==='win'||kind==='correct')pulse(460,1280,.21,.11,'sine')
 else if(kind==='skip')pulse(660,310,.13,.06)
 else if(kind==='tick')pulse(1040,480,.045,.055)
 else pulse(820,410,.065,.05,'sine')
}
document.addEventListener('pointerdown',initSound,{passive:true,capture:true})
document.addEventListener('click',e=>{
 if(e.target.closest('button:not(:disabled):not([data-audio]),a')){initSound();sfx('tap')}
},true)
window.addEventListener('storage',e=>{if(['mw-sound','mw-volume'].includes(e.key)){if(master)master.gain.value=on()?volume()/100:0;syncSound()}})
let lastTick=''
function countdown(deadline,phase){
 if(!deadline||!['vote','tievote','rps','roulettePick','tod'].includes(phase))return
 const left=Math.ceil((deadline-Date.now())/1000),key=deadline+'-'+left
 if(left<1||left>3||key===lastTick)return
 lastTick=key;pulse(440+100*(3-left),220,.115,.085)
}
const icons=['😂','🔥','👏','😮','❤️']
function reacts(){
 return '<div class="react19" role="group" aria-label="Reaktionen">'+icons.map((v,i)=>`<button onclick="Kit.react(${i})" aria-label="${['Lachen','Feuer','Applaus','Überrascht','Herz'][i]}">${v}</button>`).join('')+'</div>'
}
let lastReact=0
function react(i){
 if(Date.now()-lastReact<1100)return
 lastReact=Date.now()
 if(offline())showReact(i)
 else if(socket.connected)socket.volatile.emit('react',i)
}
function showReact(i,id){
 if(!Number.isInteger(i)||!icons[i]||!enabled('react')||document.hidden||!document.querySelector('.react19'))return
 const el=document.createElement('div')
 el.className='float19'
 if(id&&typeof Faces!=='undefined')el.innerHTML=Faces.by(id,40)
 el.append(icons[i]);el.style.left=(13+Math.random()*65)+'vw'
 document.body.append(el)
 if(enabled('motion'))el.animate?.([{transform:'translateY(0) scale(.6)',opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.65},{transform:'translateY(-28vh) scale(1.15)',opacity:0}],{duration:1480,easing:'ease-out'})
 setTimeout(()=>el.remove(),enabled('motion')?1470:780)
 pulse(350+i*85,860+i*130,.13,.052,'sine')
}
// The same start timestamp gives every client the same rhythm, independent of the hidden deadline.
function rhythm(startId){
 let seed=startId>>>0
 const pick=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 const beats=[]
 let ms=0
 function phase(gap,count){
  for(let i=0;i<count&&ms<12000;i++,ms+=gap)beats.push({ms,gap})
 }
 phase(500,2+pick(2))
 phase(300,1+pick(2))
 phase(150,3+pick(3))
 while(ms<12000){
  phase(500,1+pick(3))
  phase(300,1+pick(4))
  phase(150,3+pick(6))
 }
 return beats
}
style.textContent+=`
#chaosEdge{position:fixed;inset:0;pointer-events:none;z-index:1800;box-shadow:inset 0 0 0 3px #ff4b57,inset 0 0 32px 5px #f2344899;opacity:.46}
html.mwStill #chaosEdge{opacity:.48!important}
`
let edge,beatTimers=[]
function clearSignals(){
 beatTimers.forEach(clearTimeout);beatTimers=[]
 edge?.remove();edge=null
}
function signals(){
 clearSignals()
 if(!activeChaos||document.hidden)return
 const {start,end,beats}=activeChaos
 const now=performance.now()
 if(now>=end)return
 edge=document.createElement('div')
 edge.id='chaosEdge';edge.setAttribute('aria-hidden','true')
 document.body.append(edge)
 for(const {ms,gap} of beats){
  const at=start+ms
  if(at<now-65||at>=end)continue
  beatTimers.push(setTimeout(()=>{
   if(!edge||document.hidden||performance.now()>Math.min(end,at+90))return
   if(enabled('motion'))edge.animate?.([{opacity:gap===150?.80:.93},{opacity:.46}],{duration:gap*.91,easing:'ease-out'})
   buzz(gap===150?16:gap===300?21:26)
  },Math.max(0,at-now)))
 }
 beatTimers.push(setTimeout(clearSignals,end-now))
}
document.addEventListener('visibilitychange',signals)
window.addEventListener('pagehide',clearSignals)
window.addEventListener('pageshow',signals)

let beepNodes=[],runID=null,activeChaos=null
function silence(){
 for(const node of beepNodes){try{node.stop();node.disconnect()}catch{}}
 beepNodes=[];runID=null
}
function scheduleBeeps(){
 if(!activeChaos||!context||!on()||document.hidden||context.state!=='running'){silence();return}
 if(runID===activeChaos.id)return
 silence()
 runID=activeChaos.id
 const now=performance.now(),at=context.currentTime
 for(const beat of activeChaos.beats){
  const ms=activeChaos.start+beat.ms
  if(ms>=activeChaos.end)break
  if(ms<now-65)continue
  const t=at+Math.max(0,ms-now)/1000
  const o=context.createOscillator(),g=context.createGain()
  o.type='sine';o.frequency.value=880
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.006)
  g.gain.setValueAtTime(.13,t+.072);g.gain.linearRampToValueAtTime(0,t+.09)
  o.connect(g);g.connect(master);o.start(t);o.stop(t+.095);beepNodes.push(o)
 }
}
function chaosClock(s){
 if(s?.phase!=='chaosPlay'){activeChaos=null;clearSignals();silence();return}
 const id=s.chaosStartedAt
 if(activeChaos?.id!==id){
  const elapsed=Math.max(0,(s.serverTime??Date.now())-id)
  const start=performance.now()-elapsed
  // Online schedule a uniform beat up to the maximum. The reveal cancels the rest.
  activeChaos={id,start,beats:rhythm(id),end:start+(offline()?s.deadline-id:12000)}
  signals()
 }
 scheduleBeeps()
}
document.addEventListener('visibilitychange',scheduleBeeps)
window.addEventListener('pagehide',silence)
window.addEventListener('pageshow',scheduleBeeps)

function burst(){
 if(!enabled('motion')||!Element.prototype.animate)return
 for(let i=0;i<32;i++){
  const el=document.createElement('i'),dir=i%2?1:-1
  el.style.cssText=`pointer-events:none;position:fixed;z-index:5000;left:${dir===1?2:98}vw;top:56vh;width:7px;height:12px;border-radius:2px;background:${['#e3ff8b','#ff9ece','#a3eaff','#ffd582','#bd9bff'][i%5]}`
  document.body.append(el)
  const x=dir*(12+Math.random()*65),y=8+Math.random()*35
  el.animate([{transform:'scale(.3)'},{offset:.4,transform:`translate(${x*.65}vw,-${y}vh) rotate(260deg)`,opacity:1},{transform:`translate(${x}vw,28vh) rotate(650deg)`,opacity:0}],{duration:900+Math.random()*650,easing:'ease-out'}).onfinish=()=>el.remove()
 }
}
let scene='',jobs=[]
function effects(s){
 chaosClock(s)
 const phase=s?.phase,card=s?.todCard||s?.tod?.card
 const key=s?[s.code,s.mode,s.round,phase,s.number,s.idx,s.voter,s.todIndex,s.tod?.turn,card?.kind,s.roundNumber,s.rpsRounds,s.rouletteRound,s.rouletteBoard,s.spinStart,s.fateSpinAt,s.chaosWheelAt].join('/'):''
 if(typeof Faces!=='undefined'&&enabled('react')&&['result','rpsresult','resolved','chaosPrize','fateResult'].includes(phase)&&!$('.react19')){
  const top=$('#roomMenu')
  if(top)top.insertAdjacentHTML('afterend',reacts())
 }
 if(scene===key)return
 scene=key;jobs.forEach(clearTimeout);jobs=[]
 if(!s)return
 const later=(ms,fn)=>jobs.push(setTimeout(fn,ms))
 const beat=()=>{pulse(150,53,.17,.15);later(150,()=>pulse(125,58,.12,.1))}
 const reveal=['prize','chaosPrize','fateResult','result','whoResult','majorityResult','rpsReveal','rpsresult','tieFinal','resolved'].includes(phase)
 const loss=['chaosReveal','chaosLoser'].includes(phase)
 if(reveal){burst();buzz([30,55,60]);pulse(300,920,.19,.055)}
 if(loss){if(offline()&&s.mode==='chaos')pulse(190,36,.42,.18);buzz([85,65,90]);beat();later(630,beat)}
 if(['wheel','fateSpin','chaosWheel'].includes(phase)){
  const start=s.spinStart||s.fateSpinAt||s.chaosWheelAt||Date.now()
  const elapsed=Date.now()-start
  for(const ms of [300,1140,1880,2570,3170,3710,4160])if(ms>=elapsed)later(ms-elapsed,beat)
 }
 if(phase==='tod'&&!card&&s.settings.randomTurn&&enabled('motion')){
  const name=$('.mwWho')
  name?.animate?.([{opacity:0,transform:'translateY(-24px)'},{opacity:1,transform:'translateY(4px)',offset:.75},{transform:'none'}],{duration:480})
 }
 if(phase==='tod'){pulse(card?760:270,card?190:530,.14,.07);buzz(card?25:12)}
 if(!enabled('motion'))return
 const target=phase==='tod'?$('.mwTruth'):document.querySelector('.card:not(.room-menu):not(.hidden):not(.lobby-summary)')
 if(target&&(reveal||loss||['vote','tievote','tod','roulettePick','rps'].includes(phase))){
  const from=loss?'translateX(-7px)':reveal?'translateY(14px) scale(.93)':'perspective(700px) rotateY(-36deg) translateY(10px)'
  target.animate?.([{opacity:.3,transform:from},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.16,.85,.25,1)'})
 }
 const animated42=phase==='vote'?'.votes40 button,.option-card,.split .choice,.pair42 .btn':phase==='battle'?'.guide4 .step42':phase==='tod'?'.mwChoices button':phase==='roulettePick'?'.tile:not(.open),.roulette-tile:not(.safe)':phase==='ballot'?'.mwChip':reveal?'.wheel-result':''
 if(animated42)document.querySelectorAll('#app '+animated42).forEach((el,i)=>el.animate?.([{opacity:.74,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:210,delay:Math.min(i*25,130),fill:'backwards'}))
 if(reveal)document.querySelectorAll('.vote-row,.side').forEach((el,i)=>el.animate?.([{opacity:0,transform:'translateX(-14px)'},{opacity:1,transform:'none'}],{duration:250,delay:80+i*55,fill:'backwards'}))
}
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('button:not(:disabled)')
 if(b&&enabled('motion'))b.animate?.([{scale:'1'},{scale:'.96'},{scale:'1'}],{duration:165})
},{passive:true})

function soundChip(){
 return `<button data-audio class="mwBtn" style="min-height:40px;width:auto;margin:5px" aria-pressed="${on()}" onclick="Kit.toggle()">${on()?'🔊 Ton an':'🔇 Ton aus'}</button>`
}
return {readyDuel,remember,neverVote,neverResult,battle,ballot,attempt,cast25,editAmount,soundChip,toggle,mixer,setVolume,pulse,sfx,react,showReact,countdown,burst,buzz,stats,banner,effects,fxControls,fxToggle,todScreen,catalogue,starPayload,open,tutorial,choice,source:source4,set,theme4,game4,games,mode4,display4,full4,suggest,pick,wheel,collect,keep}
})()
