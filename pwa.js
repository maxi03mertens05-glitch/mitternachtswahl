(()=>{
 const $=s=>document.querySelector(s)
 const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches
 let promptEvent=null,registration,applying=false,checkedAt=0
 let status='Offline-Speicher wird geprüft …',ready=false
 const safeHome=()=>!!$('#mwHome')&&!document.hidden
 const isApple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
 const dialog=document.createElement('dialog')
 dialog.id='mwInstall'
 dialog.setAttribute('aria-labelledby','mwTitle')
 dialog.innerHTML=`<form method="dialog"><button class="mwClose" aria-label="Schließen">×</button></form>
 <img src="/icon-180.png" width="72" height="72" alt="">
 <h2 id="mwTitle">Mitternachtswahl</h2>
 <p class="mwBy">Version 2.27<br>Entwickelt von <b>Maximilian Mertens</b></p>
 <div data-ready role="status"></div>
 <section id="how27"><h3>Auf den Home-Bildschirm</h3>
 <button class="mwPrimary" id="mwNative" hidden>App installieren</button>
 <details id="ios27"><summary>iPhone &amp; iPad · Safari</summary>
 <ol><li>Diese Seite in <b>Safari</b> öffnen.</li><li>Auf <b>Teilen</b> tippen, je nach Ansicht zuerst auf „…“.</li><li><b>Zu Home-Bildschirm hinzufügen</b> wählen. Falls nötig, unter „Aktionen bearbeiten“ einblenden.</li><li>Falls angeboten, <b>Als Web-App öffnen</b> einschalten. Dann <b>Hinzufügen</b> antippen.</li></ol></details>
 <details id="android27"><summary>Android · Chrome</summary><p>Im Menü ⋮ „Installieren und Verknüpfung erstellen“ oder „Zum Startbildschirm hinzufügen“ wählen und die Installation bestätigen.</p></details></section>
 <p class="mwBy">Öffne die App einmal mit Internet über ihr Symbol. Sobald „Offline bereit“ erscheint, kannst du „Ein Handy / Offline“ auch im Flugmodus spielen. Online-Räume brauchen Internet.</p>
 <button class="mwPrimary" id="mwCheck">Nach Updates suchen</button><p id="mwNote" role="status"></p>`
 document.body.append(dialog)
 $(isApple?'#ios27':'#android27').open=true
 function paint(){
  for(const el of document.querySelectorAll('[data-ready],#cacheStatus')){
   el.textContent=status;el.classList.toggle('mwReady',ready)
  }
  for(const b of document.querySelectorAll('[data-install]'))b.textContent=standalone()?'App-Info':'App installieren'
  $('#how27').hidden=standalone()
  $('#mwNative').hidden=!promptEvent
  const update=$('#mwUpdate')
  if(update)update.hidden=!registration?.waiting||applying
 }
 function show(){paint();dialog.showModal()}
 function checkCache(){
  const worker=navigator.serviceWorker?.controller
  if(!worker)return
  const channel=new MessageChannel()
  const timer=setTimeout(()=>channel.port1.close(),4000)
  channel.port1.onmessage=e=>{
   clearTimeout(timer);channel.port1.close()
   ready=e.data===true
   status=ready?'✓ Offline bereit':'Offline-Speicher unvollständig. Bitte online erneut öffnen.'
   paint()
  }
  worker.postMessage('check',[channel.port2])
 }
 async function refresh(manual=false){
  if(!registration||!navigator.onLine){
   if(manual)$('#mwNote').textContent='Bitte mit Internet erneut versuchen.'
   return
  }
  checkedAt=Date.now()
  if(manual)$('#mwNote').textContent='Suche läuft …'
  try{
   if(!registration.waiting)await registration.update()
   if(manual)$('#mwNote').textContent=registration.waiting?'Update auf der Startseite verfügbar.':registration.installing?'Neue Version wird geladen …':'Keine neue Version gefunden.'
   checkCache();paint()
  }catch{if(manual)$('#mwNote').textContent='Updateprüfung fehlgeschlagen. Später erneut versuchen.'}
 }
 function watch(){
  const worker=registration.installing
  worker?.addEventListener('statechange',()=>{
   if(worker.state==='installed'&&navigator.serviceWorker.controller){
    $('#mwNote').textContent='Update auf der Startseite verfügbar.'
    setTimeout(paint,50)
   }
   if(worker.state==='redundant'&&!ready&&!registration.active){
    status='Offline-Speicherung fehlgeschlagen. Bitte online neu laden.';paint()
   }
  })
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-install]'))show()
  if(e.target.closest('#mwUpdate')&&registration?.waiting&&safeHome()){
   applying=true;paint();registration.waiting.postMessage('activate')
  }
 })
 $('#mwCheck').onclick=()=>refresh(true)
 $('#mwNative').onclick=async()=>{
  if(!promptEvent)return
  const p=promptEvent;promptEvent=null
  await p.prompt();await p.userChoice;paint()
 }
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;paint()})
 addEventListener('appinstalled',()=>{promptEvent=null;dialog.close();paint()})
 addEventListener('pageshow',()=>{paint();checkCache()})
 addEventListener('online',()=>refresh())
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){paint();checkCache();if(Date.now()-checkedAt>300000)refresh()}
 })
 window.mwPaint=paint
 paint()
 if(!navigator.serviceWorker){
  status='Offline-Speicher ist in diesem Browser nicht verfügbar.';paint();return
 }
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(applying&&safeHome()){location.reload();return}
  applying=false;checkCache();paint()
 })
 navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(reg=>{
  registration=reg;checkedAt=Date.now();watch();reg.addEventListener('updatefound',watch)
  paint();checkCache()
  navigator.serviceWorker.ready.then(checkCache)
 }).catch(()=>{
  status='Offline-Speicherung nicht bestätigt. Bitte online neu laden.';paint();checkCache()
 })
 setTimeout(()=>{if(!ready){status='Offline noch nicht bestätigt · App-Info öffnen';paint();checkCache()}},12000)
})()
