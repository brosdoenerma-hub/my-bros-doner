"use strict";
const install=document.getElementById("install"),offline=document.getElementById("offline"),help=document.getElementById("help"),helpTitle=document.getElementById("help-title"),helpText=document.getElementById("help-text");
let deferredPrompt=null;
const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function installState(){install.hidden=standalone()}
function dialog(title,html){helpTitle.textContent=title;helpText.innerHTML=html;if(!help.open)help.showModal()}
function connection(){offline.hidden=navigator.onLine;document.body.classList.toggle("offline-links",!navigator.onLine)}
window.addEventListener("online",connection);
window.addEventListener("offline",connection);
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredPrompt=event});
window.addEventListener("appinstalled",()=>{deferredPrompt=null;install.hidden=true});
window.matchMedia("(display-mode: standalone)").addEventListener?.("change",installState);
install.addEventListener("click",async()=>{
  if(standalone())return;
  if(deferredPrompt){let prompt=deferredPrompt;deferredPrompt=null;try{await prompt.prompt();await prompt.userChoice;return}catch(_){}}
  dialog("App installieren","<h3>iPhone / iPad</h3><p>In Safari öffnen, Teilen antippen und „Zum Home-Bildschirm“ wählen. Falls angeboten, „Als Web-App öffnen“ aktivieren.</p><h3>Android / Computer</h3><p>Im unterstützten Browser das Installationssymbol oder den Menüeintrag „App installieren“ wählen.</p><p>Auf anderen Geräten benötigt die App eine erreichbare HTTPS-Adresse.</p>");
});
document.getElementById("cart").addEventListener("click",()=>dialog("Warenkorb","<p>Dein Warenkorb liegt im vorhandenen Bestellsystem. Auf der Website oben auf das Warenkorb-Symbol tippen.</p><a class=\"primary\" data-online href=\"https://mybros-doner.de/#cartTop\">Zum Warenkorb auf der Website →</a>"));
document.addEventListener("click",event=>{const link=event.target.closest?.("[data-online]");if(link&&!navigator.onLine){event.preventDefault();dialog("Keine Internetverbindung","<p>Bitte verbinde dich mit dem Internet, um die Bestellung oder dein Kundenkonto zu öffnen.</p>")}});
installState();connection();
if(window.isSecureContext&&"serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>console.warn("App-Installation derzeit nicht verfügbar.")));
