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
function renderProfile(version){
 const profile=profiles[version];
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
  compat.dataset.state="ok"; launch.href="https://patnawa.github.io/GoldhenPS4/g2all/";
  launch.setAttribute("aria-disabled","false"); launch.classList.remove("disabled"); launch.removeAttribute("tabindex");
 }else{
  description.textContent=profile?.special?"CAUTION · "+profile.method:"NOT SUPPORTED · "+(profile?.method||"No compatibility information is available.")+" Do not launch this route.";
  compat.dataset.state="warning"; launch.href="#"; launch.setAttribute("aria-disabled","true"); launch.classList.add("disabled"); launch.setAttribute("tabindex","-1");
 }
 compat.append(heading,description);
 try{localStorage.setItem(STORAGE_KEY,version);}catch(_){}
}
buttons.forEach(button=>button.addEventListener("click",()=>renderProfile(button.dataset.version)));
try{const saved=localStorage.getItem(STORAGE_KEY);if(saved&&profiles[saved])selected=saved;}catch(_){}
note.textContent="Verify this number in Settings → System → System Information. MIGO cannot detect it automatically.";
renderProfile(selected);
launch.addEventListener("click",event=>{if(launch.getAttribute("aria-disabled")==="true")event.preventDefault();});
if("serviceWorker" in navigator && location.protocol!=="file:"){
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>console.info("MIGO offline shell is unavailable in this browser.")));
}