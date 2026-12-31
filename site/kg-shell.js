/* ===========================================================================
   kg-shell.js - fill the footer deploy-record chip from the apex endpoint.

   It reads the age of the signer-declared timestamp in the apex
   /.well-known/kg-verify.json. It does not check the signature or any hash, so
   the label never says "verified". Without JS, or if the apex does not allow
   the cross-origin read, the chip stays neutral.
   =========================================================================== */
(function () {
  var el = document.querySelector("[data-kg-attest]");
  if (!el) return;
  var label = el.querySelector(".kg-attest-label");

  fetch("https://kineticgain.com/.well-known/kg-verify.json", { mode: "cors" })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (j) {
      var asOf = (j.audit && j.audit.as_of) || j.as_of;
      var days = Math.floor((Date.now() - Date.parse(asOf)) / 86400000);
      label.textContent = "deploy record: " +
        (days >= 0 ? days + " days old" : "found, age unknown") + ", signature not checked here";
    })
    .catch(function () {
      label.textContent = "deploy record: unavailable";
    });
})();
