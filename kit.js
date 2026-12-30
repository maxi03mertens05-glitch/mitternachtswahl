const Kit=(()=>{
const titles={who:'Wer würde eher?',majority:'Mehrheit oder Minderheit',chaos:'Countdown-Chaos',roulette:'Risiko-Roulette',fate:'Schicksalsrad',finger:'Finger-Auswahl',tabu:'Sag’s anders'}
const tips={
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
 d.innerHTML='<button style="float:right" aria-label="Schließen">✕</button><div class="mwTag">MITTERNACHTSWAHL · 2.9</div><h2>'+title+'</h2><section></section>'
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
const bag={}
function source(m,s,host=true){
 const src=s.source||'own',cat=s.cat||'mix'
 const opts=(obj,val)=>Object.entries(obj).map(([id,t])=>`<option value="${id}" ${val===id?'selected':''}>${t}</option>`).join('')
 const modes={own:'Selbst schreiben',auto:'Zufällig ziehen',both:'Eigene + Vorschläge'},cats={mix:'Mix ohne 18+ · 190',fun:'Lustig · 65',party:'Party · 65',flirt:'Flirt · 60',hot:'18+ · Hardcore · 100'}
 const help=`<button class="mwBtn" onclick="Kit.tutorial('${m}',undefined,true)">? So geht’s</button>`
 if(['tabu','finger'].includes(m))return help
 if(m==='fate')return help+(host?`<button class="mwBtn" onclick="${offline()?'openOfflineFateEditor':'openFateEditor'}()">Rad bearbeiten / mischen</button>`:'')
 return `<div class="card compact-card"><span class="eyebrow">SPIELINHALTE</span>${host?`<select class="mwPick" aria-label="Inhalte" onchange="Kit.set('source',this.value)">${opts(modes,src)}</select>${src==='own'?'':`<select class="mwPick" aria-label="Kategorie" onchange="Kit.set('cat',this.value)">${opts(cats,cat)}</select>`}`:`<p>${modes[src]} · ${src==='own'?'':cats[cat]}</p>`}${src!=='own'&&cat==='hot'?'<p>Nur für Erwachsene. Alle dürfen passen.</p>':''}${help}</div>`
}
function set(key,val){
 if(val==='hot'&&!confirm('Alle sind mindestens 18 und möchten intime Fragen oder Aufgaben?'))val='mix'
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
function wheel(){reuse('fate',{fields:Decks.draw('fate','mix',10,bag)})}
function keep(wheel=false){return !!$(wheel?'#mwWheelKeep':'#mwKeep')?.checked}
return {open,tutorial,choice,source,set,suggest,pick,wheel,collect,keep}
})()
