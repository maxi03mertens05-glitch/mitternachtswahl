const Kit=(()=>{
const titles={tod:'Wahrheit oder Pflicht',who:'Wer würde eher?',majority:'Mehrheit oder Minderheit',chaos:'Countdown-Chaos',roulette:'Risiko-Roulette',fate:'Schicksalsrad',finger:'Finger-Auswahl',tabu:'Sag’s anders'}
const tips={
 tod:['Wählt 16+ oder gemeinsam 18+. Ihr spielt reihum.','Wähle Wahrheit für eine Frage oder Pflicht für eine Aufgabe. Antworte laut oder mach die Aufgabe.','Mit „Erledigt“ oder „Passen“ geht es weiter. Körperkontakt braucht zwei klare Ja.'],
 who:['Schreibt Fragen oder zieht Karten.','Wählt geheim eine Person oder passt.','Seht nach jeder Frage die Stimmen. Bei Gleichstand gibt es ein Duell oder eine Stichwahl.'],
 majority:['Legt jeweils zwei Alternativen fest oder zieht Karten.','Stimmt für A oder B oder passt.','Die größere Gruppe gewinnt. Jetzt seht ihr die Namen.'],
 chaos:['Legt Aufgaben fest und merkt euch die Zeit.','Gebt den Countdown weiter. Die Uhr bleibt verdeckt.','Bei Zeitablauf zieht das Rad eine freiwillige Aufgabe.'],
 roulette:['Füllt das Aufgabenrad.','Wählt reihum ein freies Feld.','Wer die Niete aufdeckt, bekommt eine freiwillige Aufgabe.'],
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
 d.innerHTML='<button style="float:right" aria-label="Schließen">✕</button><div class="mwTag">MITTERNACHTSWAHL · 2.16</div><h2>'+title+'</h2><section></section>'
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>d.remove();d.showModal();return d
}
function tutorial(m,done=()=>{},force=false){
 const key='mw-guide-'+m
 if(!tips[m]||(!force&&localStorage.getItem(key)))return done()
 const d=box(titles[m]),area=d.querySelector('section')
 let n=0
 function paint(){
 area.innerHTML='<div class="mwTag">SCHRITT '+(n+1)+' / 3</div><div style="font-size:21px;margin:18px 0 26px">'+tips[m][n]+'</div><button class="go">'+(n===2?'Verstanden':'Weiter →')+'</button><button>Überspringen</button>'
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
const starKey='mw-general-stars-v1'
function preferences(){
 try{return Decks.preferences(JSON.parse(localStorage.getItem(starKey)))}catch{return Decks.preferences()}
}
Decks.local=preferences
function catalogue(){
 const d=box('Allgemeine Sammlung')
 d.classList.add('mwCatalog')
 const head=document.createElement('div')
 head.className='mwHead'
 head.append(d.querySelector('h2'),d.querySelector('button'))
 d.querySelector('.mwTag').replaceWith(head)
 const root=d.querySelector('section')
 let age='16',starsOnly=false,limit=24
 const pref=preferences()
 const games={tod:'Wahrheit oder Pflicht',who:'Wer würde eher?',majority:'Mehrheit oder Minderheit',chaos:'Countdown-Chaos & Risiko-Roulette',fate:'Schicksalsrad'}
 const labels={truth:'Wahrheit',dare:'Pflicht',mix:'Alle',party:'Party',flirt:'Flirt',group:'Gruppenflirts',hot:'Hardcore',group18:'Gruppenaufgaben'}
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
 function matches(e,m){return m==='tod'?e.tod:e.mode===m}
 function gamesForAge(){
  const previous=game.value
  game.replaceChildren()
  if(age==='all')add(game,'fate','Schicksalsrad · '+count(age))
  else{
   add(game,'','Alle Spiele · '+count(age))
   for(const m of ['who','majority','chaos','tod'])add(game,m,games[m]+' · '+entries.filter(x=>x.age===age&&matches(x,m)).length)
   if(previous!=='fate')game.value=previous
  }
  game.disabled=age==='all'
  categories()
 }
 const scope=()=>entries.filter(e=>e.age===age&&(!game.value||matches(e,game.value)))
 function categories(){
  const list=scope()
  category.replaceChildren()
  add(category,'','Alle Kategorien · '+list.length)
  for(const key of ['truth','dare','party','locker','flirt','group','hot','group18']){
   if(game.value&&(['truth','dare'].includes(key)!==(game.value==='tod')))continue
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
   meta.textContent=(age==='all'?'Ohne Alterskategorie':age+'+ · '+e.tags.map(k=>k==='locker'?'Locker':labels[k]).join(' · '))
   row.append(meta)
   for(const line of e.text.split('\n')){
    const text=document.createElement('div');text.textContent=line;row.append(text)
   }
   const caption=document.createElement('p');caption.textContent=games[e.mode]+(e.tod&&e.mode!=='tod'?' · Wahrheit oder Pflicht':'')+(e.tags.includes('locker')?' · Schicksalsrad (Mini-Challenge)':'')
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
 return {ids:[...p.ids],boost:p.boost}
}

const bag={}
function source(m,s,host=true){
 const src=s.source||'own',cat=s.cat||'mix'
 const opts=(obj,val)=>Object.entries(obj).map(([id,t])=>`<option value="${id}" ${val===id?'selected':''}>${t}</option>`).join('')
 const modes={own:'Selbst schreiben',auto:'Zufällig ziehen',both:'Eigene + Vorschläge'}
 const stacks=Decks.decks[m]||{}
 const labels={mix:'16+ · Mix',party:['roulette','chaos'].includes(m)?'16+ · Locker':'16+ · Party',flirt:'16+ · Flirt',group:'💞 16+ · Nur Gruppenflirts',hot:'18+ · Hardcore',group18:'🔥 18+ · Nur Gruppenaufgaben'}
 const cats=Object.fromEntries(Object.keys(labels).filter(k=>stacks[k]).map(k=>[k,labels[k]+' · '+stacks[k].length]))
 const isTask=['chaos','roulette'].includes(m)
 const help=`<button class="mwBtn" onclick="Kit.tutorial('${m}',undefined,true)">? So geht’s</button>`
 if(m==='tod')return `<div class="card compact-card"><span class="eyebrow">KARTEN WÄHLEN</span>${host?`<select class="mwPick" aria-label="Altersgruppe" onchange="Kit.set('cat',this.value)"><option value="mix">16+ · Flirt &amp; Gefühle</option><option value="hot" ${cat==='hot'?'selected':''}>18+ · Intim</option></select>`:`<p>${cat==='hot'?'18+ · Intim':'16+ · Flirt & Gefühle'}</p>`}<p class="tiny">80 Fragen · 40 Aufgaben · Passen jederzeit möglich</p>${help}</div>`
 if(['tabu','finger'].includes(m))return help
 if(m==='fate')return help+(host?`<button class="mwBtn" onclick="${offline()?'openOfflineFateEditor':'openFateEditor'}()">Rad bearbeiten / mischen</button>`:'')
 return `<div class="card compact-card"><span class="eyebrow">SPIELINHALTE</span>${host?`<select class="mwPick" aria-label="Inhalte" onchange="Kit.set('source',this.value)">${opts(modes,src)}</select>${src==='own'?'':`<select class="mwPick" aria-label="Kategorie" onchange="Kit.set('cat',this.value)">${opts(cats,cat)}</select>`}`:`<p>${modes[src]} · ${src==='own'?'':cats[cat]}</p>`}${src!=='own'&&['hot','group18'].includes(cat)?'<p>Nur für Erwachsene. Alle dürfen passen. Körperkontakt nur nach einem klaren Ja von beiden.</p>':''}${isTask?'<p class="tiny">12 Felder pro Dreh. '+(src==='own'?'Eure Aufgaben werden mit Karten aus „Locker“ ergänzt.':'Freie Felder füllen wir aus der gewählten Kategorie.')+'</p>':''}${help}</div>`
}
function set(key,val){
 if(['hot','group18'].includes(val)&&!confirm('Alle sind mindestens 18 und möchten intime Fragen oder Aufgaben?'))val='mix'
 if(offline()){
 if(key==='source'&&val==='own')S.settings.cat='mix'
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
 const wait=`<p class="sub">${escape(name)} ist dran.</p>`
 return `<div class="card mwTruth">
 <span class="eyebrow">${age==='hot'?'18+':'16+'} · WAHRHEIT ODER PFLICHT</span>
 <div class="mwWho">${escape(name)}</div>
 <h2>${title}</h2>
 ${!card?canPlay?`<div class="mwChoices">${button('truth','Wahrheit')}${button('dare','Pflicht')}</div>`:wait:
 `<p class="mwPrompt">${escape(card.text)}</p>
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
 const label=left?left+' s':'Zeit um'
 if(el.textContent!==label)el.textContent=label
},200)
return {todScreen,catalogue,starPayload,open,tutorial,choice,source,set,suggest,pick,wheel,collect,keep}
})()
