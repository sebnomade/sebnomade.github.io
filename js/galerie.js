/* Galerie : filtres par thème et bouton « Voir plus ». Sans JavaScript, toutes les photos restent visibles. */
(function () {
  var PAGE = 30;
  var bar = document.getElementById("filters");
  var count = document.getElementById("count");
  var more = document.getElementById("more");
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  if (!bar || !count || !tiles.length) return;

  var buttons = Array.prototype.slice.call(bar.querySelectorAll("[data-filter]"));
  var valid = buttons.map(function (b) { return b.getAttribute("data-filter"); });
  var filter = "tous";
  var limit = PAGE;

  function render() {
    var total = 0, shown = 0;
    tiles.forEach(function (t) {
      var match = filter === "tous" || t.getAttribute("data-theme") === filter;
      var show = false;
      if (match) {
        total += 1;
        if (shown < limit) { shown += 1; show = true; }
      }
      t.hidden = !show;
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === filter));
    });
    count.textContent = (shown < total ? shown + " sur " + total : total) + (total > 1 ? " photos" : " photo");
    if (more) {
      more.parentNode.hidden = shown >= total;
      more.textContent = "Voir plus de photos (" + Math.min(PAGE, total - shown) + ")";
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      filter = b.getAttribute("data-filter");
      limit = PAGE;
      render();
      if (window.history && history.replaceState) {
        history.replaceState(null, "", filter === "tous" ? location.pathname : "#" + filter);
      }
    });
  });
  if (more) {
    more.addEventListener("click", function () { limit += PAGE; render(); });
  }

  bar.parentNode.hidden = false; /* les filtres n'apparaissent que si le script tourne */
  var wanted = location.hash.slice(1);
  if (valid.indexOf(wanted) > -1) filter = wanted;
  render();
})();
