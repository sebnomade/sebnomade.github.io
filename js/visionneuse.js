/* Visionneuse de photos : clic sur une photo -> affichage en grand, flèches pour passer à la suivante.
   Sans JavaScript, le clic ouvre simplement la grande photo. */
(function () {
  var box, img, cap, btnPrev, btnNext, btnClose, items = [], index = 0, opener = null, pushed = false;
  var startX = null;

  function build() {
    box = document.createElement("div");
    box.className = "lb";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo en grand");
    box.hidden = true;
    box.innerHTML =
      '<button type="button" class="lb-close" aria-label="Fermer">×</button>' +
      '<button type="button" class="lb-nav lb-prev" aria-label="Photo précédente">‹</button>' +
      '<figure class="lb-fig"><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-nav lb-next" aria-label="Photo suivante">›</button>';
    document.body.appendChild(box);
    img = box.querySelector("img");
    cap = box.querySelector("figcaption");
    btnPrev = box.querySelector(".lb-prev");
    btnNext = box.querySelector(".lb-next");
    btnClose = box.querySelector(".lb-close");
    btnPrev.addEventListener("click", function (e) { e.stopPropagation(); go(-1); });
    btnNext.addEventListener("click", function (e) { e.stopPropagation(); go(1); });
    btnClose.addEventListener("click", function (e) { e.stopPropagation(); close(); });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.className === "lb-fig") close(); });
    box.addEventListener("touchstart", function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function show() {
    var a = items[index];
    var thumb = a.querySelector("img");
    img.src = a.getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
    cap.textContent = (a.getAttribute("data-cap") || "") + (items.length > 1 ? "  ·  " + (index + 1) + "/" + items.length : "");
    btnPrev.hidden = btnNext.hidden = items.length < 2;
    [index - 1, index + 1].forEach(function (i) {      /* précharge les voisines */
      if (items[i]) { var p = new Image(); p.src = items[i].getAttribute("href"); }
    });
  }

  function go(step) {
    if (items.length < 2) return;
    index = (index + step + items.length) % items.length;
    show();
  }

  function open(a) {
    if (!box) build();
    var group = a.closest("[data-lightbox]");
    items = Array.prototype.slice.call(group.querySelectorAll("a[data-cap]")).filter(function (x) { return x.offsetParent !== null; });
    index = Math.max(0, items.indexOf(a));
    opener = a;
    show();
    box.hidden = false;
    document.documentElement.classList.add("lb-open");
    if (window.history && history.pushState) { history.pushState({ lb: 1 }, ""); pushed = true; }
    btnClose.focus();
  }

  function close(fromPop) {
    if (!box || box.hidden) return;
    box.hidden = true;
    img.removeAttribute("src");
    document.documentElement.classList.remove("lb-open");
    if (pushed && !fromPop) { pushed = false; history.back(); }
    pushed = false;
    if (opener) opener.focus();
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest("a[data-cap]");
    if (!a || !a.closest("[data-lightbox]")) return;
    e.preventDefault();
    open(a);
  });
  window.addEventListener("popstate", function () { close(true); });
  document.addEventListener("keydown", function (e) {
    if (!box || box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "Tab") {                      /* garde le focus dans la visionneuse */
      var f = [btnClose, btnPrev, btnNext].filter(function (b) { return !b.hidden; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
})();
