const select=document.querySelector("#firmware");
const detected=document.querySelector("#detected");
const note=document.querySelector("#device-note");
const compat=document.querySelector("#compat");

const profiles={
  "13.52":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (13.02–13.52)."},
  "13.50":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (13.02–13.52)."},
  "13.02":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (13.02–13.52)."},
  "12.02":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (11.50–12.02)."},
  "11.00":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (10.00–11.02)."},
  "9.00":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (9.00–9.60)."},
  "7.00":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (7.00–8.52)."},
  "6.72":{supported:false,detail:"Not listed in the upstream host's published compatibility table. Do not launch this route."},
  "5.05":{supported:true,detail:"Listed by the upstream host for GoldHEN v2.4b19 (5.05 / 5.07)."}
};

function update(){
  const version=select.value;
  const profile=profiles[version];
  compat.replaceChildren();
  const heading=document.createElement("strong");
  heading.textContent=version;
  const description=document.createElement("span");
  description.textContent=profile.detail+" Compatibility is reported by the upstream project, not independently verified by MIGO.";
  compat.append(heading,description);
}
select.addEventListener("change",update);

const ua=navigator.userAgent||"";
const match=ua.match(/PlayStation 4[^0-9]*([0-9]+\.[0-9]+)/i)||ua.match(/(?:Firmware|FW)[ /]([0-9]+\.[0-9]+)/i);
if(match){
  detected.textContent="Possible PS4 browser · "+match[1];
  note.textContent="Detection is unverified. Confirm the exact System Software version in Settings.";
  if(profiles[match[1]]) select.value=match[1];
}else{
  detected.textContent="Manual selection required";
  note.textContent="Open Settings → System → System Information on your PS4 to confirm the version.";
}
update();

if("serviceWorker" in navigator && location.protocol!=="file:"){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}