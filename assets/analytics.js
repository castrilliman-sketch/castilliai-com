/* Castilliai visit counts. Edit this one file.
   Cookieless GoatCounter, the same approach as mtdsoftwarecompare.co.uk:
   no cookies, no localStorage, and no count when the browser sends
   Do Not Track or Global Privacy Control.
   Nothing is loaded while GOATCOUNTER_CODE is empty.
   RETIRED: the GoatCounter tag for "castilliai" is now written directly into each page, and no page loads this file.
   TODO: create a GoatCounter site for castilliai.com and paste its code here
   (the subdomain only, e.g. "castilliai" for https://castilliai.goatcounter.com).
   Kept out of assets/config.js so the toolkit waitlist and Buy settings can change separately. */
(function () {
  var GOATCOUNTER_CODE = "";

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    var gc = (GOATCOUNTER_CODE || "").trim();
    var gcOff = !gc || gc.charAt(0) === "[" || gc === "TODO";
    var dnt = navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true;
    if (gcOff || dnt) return;
    window.goatcounter = { no_onload: false };
    var gs = document.createElement("script");
    gs.async = true;
    gs.src = "https://gc.zgo.at/count.js";
    gs.setAttribute("data-goatcounter", "https://" + encodeURIComponent(gc) + ".goatcounter.com/count");
    document.head.appendChild(gs);
  });
})();
