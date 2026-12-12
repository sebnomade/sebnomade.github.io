/* Filtres de la galerie : sans JavaScript, toutes les photos restent visibles. */
(function () {
  var bar = document.getElementById("filters");
  var count = document.getElementById("count");
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  if (!bar || !count || !tiles.length) return;

  var buttons = Array.prototype.slice.call(bar.querySelectorAll("[data-filter]"));
  var valid = buttons.map(function (b) { return b.getAttribute("data-filter"); });

  function apply(filter) {
    var n = 0;
    tiles.forEach(function (t) {
      var show = filter === "tous" || t.getAttribute("data-theme") === filter;
      t.hidden = !show;
      if (show) n += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === filter));
    });
    count.textContent = n + (n > 1 ? " photos" : " photo");
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      apply(f);
      if (window.history && history.replaceState) {
        history.replaceState(null, "", f === "tous" ? location.pathname : "#" + f);
      }
    });
  });

  bar.parentNode.hidden = false; /* les filtres n'apparaissent que si le script tourne */
  var wanted = location.hash.slice(1);
  apply(valid.indexOf(wanted) > -1 ? wanted : "tous");
})();
