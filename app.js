const select = document.querySelector("#firmware");
const detected = document.querySelector("#detected");
const note = document.querySelector("#device-note");
const compat = document.querySelector("#compat");

const profiles = {
  "5.05": {ok:true, range:"5.05 / 5.07", method:"505 exploit"},
  "5.07": {ok:true, range:"5.05 / 5.07", method:"505 exploit"},
  "7.00": {ok:true, range:"7.00–8.52", method:"700 alert / lapse"},
  "8.52": {ok:true, range:"7.00–8.52", method:"700 alert / lapse"},
  "9.00": {ok:true, range:"9.00–9.60", method:"900 alert / lapse"},
  "9.60": {ok:true, range:"9.00–9.60", method:"900 alert / lapse"},
  "10.00": {ok:true, range:"10.00–11.02", method:"CSS chain"},
  "11.00": {ok:true, range:"10.00–11.02", method:"CSS chain"},
  "11.02": {ok:true, range:"10.00–11.02", method:"CSS chain"},
  "11.50": {ok:true, range:"11.50–12.02", method:"Lapse (AIO race)"},
  "12.02": {ok:true, range:"11.50–12.02", method:"Lapse (AIO race)"},
  "12.50": {ok:true, range:"12.50–13.00", method:"Poops"},
  "13.00": {ok:true, range:"12.50–13.00", method:"Poops"},
  "13.02": {ok:true, range:"13.02–13.52", method:"afterglow (APM UAF)"},
  "13.50": {ok:true, range:"13.02–13.52", method:"afterglow (APM UAF)"},
  "13.52": {ok:true, range:"13.02–13.52", method:"afterglow (APM UAF)"},
  "14.00": {ok:true, range:"14.00 / 14.02", method:"afterglow (APM UAF)"},
  "14.01": {ok:false, special:true, range:"14.01", method:"The upstream host routes this version but refuses before kernel writes."},
  "14.02": {ok:true, range:"14.00 / 14.02", method:"afterglow (APM UAF)"},
  "14.03": {ok:false, range:"Unsupported", method:"Explicitly unsupported by the upstream host."},
  "14.04": {ok:true, range:"14.04", method:"afunix chain"}
};

function renderProfile() {
  const version = select.value;
  const profile = profiles[version];
  compat.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = version;
  const description = document.createElement("span");
  if (profile.ok) {
    description.textContent = "UPSTREAM LISTED · " + profile.range + " · " + profile.method + ". This is a published compatibility claim, not a guarantee of success.";
    compat.dataset.state = "ok";
  } else {
    description.textContent = profile.special
      ? "CAUTION · " + profile.method
      : "NOT SUPPORTED · " + profile.method + " Do not launch this route for this firmware.";
    compat.dataset.state = "warning";
  }
  compat.append(heading, description);
  const launch = document.querySelector("#launch");
  launch.setAttribute("aria-disabled", String(!profile.ok));
  launch.classList.toggle("disabled", !profile.ok);
  launch.href = profile.ok ? "https://patnawa.github.io/GoldhenPS4/g2all/" : "#";
  launch.onclick = profile.ok ? null : event => event.preventDefault();
}
select.addEventListener("change", renderProfile);

detected.textContent = "Manual selection required";
note.textContent = "The PS4 browser does not reliably expose the exact system software version to websites. Confirm it in Settings → System → System Information.";
renderProfile();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}