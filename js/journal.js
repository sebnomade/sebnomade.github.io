/* Journal : sans JavaScript, tous les jours restent ouverts. Avec : seul le plus récent l'est. */
(function () {
  var days = Array.prototype.slice.call(document.querySelectorAll("details.day"));
  if (!days.length) return;

  days.forEach(function (d, i) { d.open = i === 0; });

  function openFromHash() {
    var id = location.hash.slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === "DETAILS") {
      el.open = true;
      el.scrollIntoView();
    }
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  var openAll = document.getElementById("open-all");
  var closeAll = document.getElementById("close-all");
  if (openAll && closeAll) {
    openAll.addEventListener("click", function () { days.forEach(function (d) { d.open = true; }); });
    closeAll.addEventListener("click", function () { days.forEach(function (d) { d.open = false; }); });
    openAll.parentNode.hidden = false;
  }
})();
