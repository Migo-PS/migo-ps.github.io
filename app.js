const buttons = [...document.querySelectorAll(".version-btn")];
const detected = document.querySelector("#detected");
const note = document.querySelector("#device-note");
const compat = document.querySelector("#compat");
const launch = document.querySelector("#launch");
const STORAGE_KEY = "migo-ps4-firmware";
const profiles = {
"5.05":{ok:true,range:"5.05 / 5.07",method:"505 exploit"},"5.07":{ok:true,range:"5.05 / 5.07",method:"505 exploit"},
"7.00":{ok:true,range:"7.00–8.52",method:"700 alert / lapse"},"8.52":{ok:true,range:"7.00–8.52",method:"700 alert / lapse"},
"9.00":{ok:true,range:"9.00–9.60",method:"900 alert / lapse"},"9.60":{ok:true,range:"9.00–9.60",method:"900 alert / lapse"},
"10.00":{ok:true,range:"10.00–11.02",method:"CSS chain"},"11.00":{ok:true,range:"10.00–11.02",method:"CSS chain"},"11.02":{ok:true,range:"10.00–11.02",method:"CSS chain"},
"11.50":{ok:true,range:"11.50–12.02",method:"Lapse (AIO race)"},"12.02":{ok:true,range:"11.50–12.02",method:"Lapse (AIO race)"},
"12.50":{ok:true,range:"12.50–13.00",method:"Poops"},"13.00":{ok:true,range:"12.50–13.00",method:"Poops"},
"13.02":{ok:true,range:"13.02–13.52",method:"afterglow (APM UAF)"},"13.50":{ok:true,range:"13.02–13.52",method:"afterglow (APM UAF)"},"13.52":{ok:true,range:"13.02–13.52",method:"afterglow (APM UAF)"},
"14.00":{ok:true,range:"14.00 / 14.02",method:"afterglow (APM UAF)"},"14.01":{ok:false,special:true,range:"14.01",method:"The upstream host routes this version but refuses before kernel writes."},
"14.02":{ok:true,range:"14.00 / 14.02",method:"afterglow (APM UAF)"},"14.03":{ok:false,range:"Unsupported",method:"Explicitly unsupported by the upstream host."},
"14.04":{ok:true,range:"14.04",method:"afunix chain"}
};
let selected = "13.52";
function guidePath(version){
 const match=/^(\d{1,2})\.(\d{2})$/.exec(version);
 if(!match)return null;
 const value=Number(match[1])*100+Number(match[2]);
 if(value===505||value===507)return "./firmware/5xx.html";
 if(value>=700&&value<=852)return "./firmware/7xx-8xx.html";
 if(value>=900&&value<=960)return "./firmware/9xx.html";
 if(value>=1000&&value<=1102)return "./firmware/10xx-11xx.html";
 if(value>=1150&&value<=1202)return "./firmware/1150-1202.html";
 if((value>=1250&&value<=1300)||(value>=1302&&value<=1352))return "./firmware/1250-1352.html";
 if(value>=1400&&value<=1404)return "./firmware/14xx.html?version="+encodeURIComponent(version);
 return null;
}
function openFirmwareGuide(version){const path=guidePath(version);if(path)location.href=path;}
function resolveProfile(version){
 if(profiles[version])return profiles[version];
 const match=/^(\d{1,2})\.(\d{2})$/.exec(version);
 if(!match)return null;
 const value=Number(match[1])*100+Number(match[2]);
 const ranges=[
  [700,852,"7.00–8.52","700 alert / lapse"],
  [900,960,"9.00–9.60","900 alert / lapse"],
  [1000,1102,"10.00–11.02","CSS chain"],
  [1150,1202,"11.50–12.02","Lapse (AIO race)"],
  [1250,1300,"12.50–13.00","Poops"],
  [1302,1352,"13.02–13.52","afterglow (APM UAF)"]
 ];
 const found=ranges.find(([min,max])=>value>=min&&value<=max);
 if(found)return {ok:true,range:found[2],method:found[3]};
 return null;
}
function renderProfile(version){
 const profile=resolveProfile(version);
 selected=version;
 buttons.forEach(button=>{
  const active=button.dataset.version===version;
  button.classList.toggle("selected",active);
  button.setAttribute("aria-pressed",String(active));
 });
 detected.textContent=version;
 compat.replaceChildren();
 const heading=document.createElement("strong"); heading.textContent=version;
 const description=document.createElement("span");
 if(profile && profile.ok){
  description.textContent="UPSTREAM LISTED · "+profile.range+" · "+profile.method+". Published compatibility information only; success is not guaranteed.";
  compat.dataset.state="ok"; launch.href=guidePath(version)||"https://patnawa.github.io/GoldhenPS4/g2all/"; launch.innerHTML="VIEW FIRMWARE GUIDE <span>↗</span>";
  launch.setAttribute("aria-disabled","false"); launch.classList.remove("disabled"); launch.removeAttribute("tabindex");
 }else{
  description.textContent=profile?.special?"CAUTION · "+profile.method:"NOT SUPPORTED · "+(profile?.method||"No compatibility information is available.")+" Do not launch this route.";
  compat.dataset.state="warning"; launch.href="#"; launch.innerHTML="FIRMWARE GUIDE / NOT SUPPORTED <span>!</span>"; launch.setAttribute("aria-disabled","true"); launch.classList.add("disabled"); launch.setAttribute("tabindex","-1");
 }
 compat.append(heading,description);
 try{localStorage.setItem(STORAGE_KEY,version);}catch(_){}
}
buttons.forEach(button=>button.addEventListener("click",()=>{renderProfile(button.dataset.version);openFirmwareGuide(button.dataset.version);}));
try{const saved=localStorage.getItem(STORAGE_KEY);if(saved&&resolveProfile(saved))selected=saved;}catch(_){}
note.textContent="Verify this number in Settings → System → System Information. MIGO cannot detect it automatically.";
renderProfile(selected);
launch.addEventListener("click",event=>{if(launch.getAttribute("aria-disabled")==="true")event.preventDefault();});
const manualFirmware=document.querySelector("#manual-firmware");
const checkFirmware=document.querySelector("#check-firmware");
if(checkFirmware&&manualFirmware){
 checkFirmware.addEventListener("click",()=>{
  const version=manualFirmware.value.trim();
  if(!/^\d{1,2}\.\d{2}$/.test(version)){
   manualFirmware.setCustomValidity("Enter a version in the format 13.52.");
   manualFirmware.reportValidity();
   return;
  }
  manualFirmware.setCustomValidity("");
  renderProfile(version);
  openFirmwareGuide(version);
 });
 manualFirmware.addEventListener("input",()=>manualFirmware.setCustomValidity(""));
}
const cacheButton=document.querySelector("#cache-site");
const offlineStatus=document.querySelector("#offline-status");
function showOfflineStatus(message,state="info"){
 if(!offlineStatus)return;
 offlineStatus.dataset.state=state;
 const label=offlineStatus.querySelector("span");
 if(label)label.textContent=message;
}
async function cacheMigoFiles(){
 if(!("serviceWorker" in navigator)||!("caches" in window)){
  showOfflineStatus("Offline caching is not available in this browser.", "warning");
  return;
 }
 cacheButton.disabled=true;
 cacheButton.textContent="CACHING…";
 showOfflineStatus("Saving MIGO interface files to this browser…");
 try{
  const registration=await navigator.serviceWorker.ready;
  const worker=registration.active||navigator.serviceWorker.controller;
  if(!worker)throw new Error("No active service worker");
  const result=await new Promise((resolve,reject)=>{
   const channel=new MessageChannel();
   const timeout=setTimeout(()=>reject(new Error("Cache request timed out")),15000);
   channel.port1.onmessage=event=>{clearTimeout(timeout);resolve(event.data);};
   worker.postMessage({type:"CACHE_MIGO_FILES"},[channel.port2]);
  });
  if(!result?.ok)throw new Error(result?.error||"Cache could not be completed");
  showOfflineStatus("MIGO site files are cached. Exploit and GoldHEN files are not included.", "ok");
 }catch(error){
  showOfflineStatus("Could not confirm the offline cache. Reopen the page while online and try again.", "warning");
 }finally{
  cacheButton.disabled=false;
  cacheButton.textContent="CACHE MIGO SITE FILES";
 }
}
if(cacheButton)cacheButton.addEventListener("click",cacheMigoFiles);
if("serviceWorker" in navigator && location.protocol!=="file:"){
 window.addEventListener("load",async()=>{
  try{
   await navigator.serviceWorker.register("./sw.js");
   const registration=await navigator.serviceWorker.ready;
   const cacheNames=await caches.keys();
   const hasMigoCache=cacheNames.includes("migo-host-shell-v9");
   showOfflineStatus(hasMigoCache?"MIGO interface cache is ready on this browser.":"MIGO interface cache is not confirmed yet. Tap the button to prepare it.",hasMigoCache?"ok":"info");
  }catch(_){showOfflineStatus("Offline caching is unavailable right now.", "warning");}
 });
}