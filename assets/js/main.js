/* Comprint Concepts Limited — site behaviour (plain JS, no libraries).
   Everything important works without it: pages, links and the WhatsApp buttons. */
(function () {
  "use strict";
  var WA = "254796333279", MAIL = "comprintconcepts@gmail.com", KEY = "cp-quote";
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ICON = function (id) { return '<svg viewBox="0 0 96 72" aria-hidden="true"><use href="assets/img/products.svg#' + id + '"></use></svg>'; };

  /* ── Theme ─────────────────────────────────────────────── */
  var themeBtn = $("#themeBtn");
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    if (themeBtn) { themeBtn.setAttribute("aria-pressed", t === "dark"); themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme"); }
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#150B1C" : "#F7F4EF");
  }
  setTheme(root.getAttribute("data-theme") || "light");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var n = root.getAttribute("data-theme") === "dark" ? "light" : "dark"; setTheme(n);
    try { localStorage.setItem("cp-theme", n); } catch (e) {}
  });

  /* ── Mobile menu ───────────────────────────────────────── */
  var menuBtn = $("#menuBtn"), mnav = $("#mnav");
  function closeMenu(focus) {
    if (!mnav) return;
    mnav.classList.remove("open"); document.body.classList.remove("lock");
    menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Open menu");
    if (focus) menuBtn.focus();
  }
  if (menuBtn && mnav) {
    menuBtn.addEventListener("click", function () {
      var open = !mnav.classList.contains("open");
      mnav.classList.toggle("open", open); document.body.classList.toggle("lock", open);
      menuBtn.setAttribute("aria-expanded", open); menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) { document.body.classList.remove("hdr-hidden"); var a = $("a", mnav); if (a) a.focus(); }
    });
    mnav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && mnav.classList.contains("open")) closeMenu(true); });
    window.matchMedia("(min-width: 981px)").addEventListener("change", function (m) { if (m.matches) closeMenu(false); });
  }

  /* ── Header hides on scroll down, returns on scroll up ─── */
  var lastY = window.scrollY, tick = false;
  window.addEventListener("scroll", function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, b = document.body;
      if (!b.classList.contains("lock")) {
        if (y > 140 && y > lastY + 8) b.classList.add("hdr-hidden");
        else if (y < lastY - 8 || y < 80) b.classList.remove("hdr-hidden");
      }
      lastY = y; tick = false;
    });
  }, { passive: true });

  /* ── Scroll reveal ─────────────────────────────────────── */
  var rv = $$(".rv");
  if (rv.length) {
    if (!("IntersectionObserver" in window) || reduce) rv.forEach(function (n) { n.classList.add("in"); });
    else {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
      rv.forEach(function (n) { io.observe(n); });
    }
  }

  /* ── Quote list (saved in the browser so it follows you between pages) ─ */
  var items = [];
  try { items = JSON.parse(localStorage.getItem(KEY) || "[]"); if (!Array.isArray(items)) items = []; } catch (e) { items = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  function find(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }
  function qtyOf(id) { var f = find(id); return f ? f.q : 0; }

  function waUrl(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }
  function mailUrl(sub, body) { return "mailto:" + MAIL + "?subject=" + encodeURIComponent(sub) + "&body=" + encodeURIComponent(body); }
  function listText() { return items.map(function (it, i) { return (i + 1) + ". " + it.n + " x " + it.q; }).join("\n"); }

  var drawer = $("#drawer"), scrim = $("#scrim"), dbody = $("#dbody"), qbar = $("#qbar"), lastFocus = null;
  var dNote = $("#dNote"), dName = $("#dName"), dWa = $("#dWa"), dMail = $("#dMail");

  function drawerMessage() {
    var t = ["Hello Comprint, I'd like a quote for:", listText()];
    if (dNote && dNote.value.trim()) t.push("Details: " + dNote.value.trim());
    if (dName && dName.value.trim()) t.push("Name: " + dName.value.trim());
    return t.join("\n");
  }
  function renderDrawer() {
    if (!dbody) return;
    if (!items.length) {
      dbody.innerHTML = '<div class="dempty"><svg viewBox="0 0 96 72" aria-hidden="true"><use href="assets/img/products.svg#box"></use></svg><p>Your quote list is empty.<br>Add items from the services page.</p><a class="btn btn--sm" href="services.html">Browse services</a></div>';
    } else {
      dbody.innerHTML = items.map(function (it) {
        return '<div class="qi" data-id="' + it.id + '"><div class="ic">' + ICON(it.i) + '</div><div><h3>' + it.n.replace(/&/g, "&amp;") +
          '</h3><div class="step"><button type="button" data-dec aria-label="Less ' + it.n + '">−</button><output>' + it.q +
          '</output><button type="button" data-inc aria-label="More ' + it.n + '">+</button></div></div><button class="rm" type="button" data-rm aria-label="Remove ' + it.n + '">×</button></div>';
      }).join("");
    }
    var has = items.length > 0, msg = has ? drawerMessage() : "";
    if (dWa) { dWa.href = has ? waUrl(msg) : "#"; dWa.setAttribute("aria-disabled", !has); }
    if (dMail) { dMail.href = has ? mailUrl("Quote request: " + items.length + " item" + (items.length > 1 ? "s" : ""), msg) : "#"; dMail.setAttribute("aria-disabled", !has); }
  }
  function renderCounts(bump) {
    var n = items.length;
    $$("[data-qcount]").forEach(function (el) {
      el.textContent = n; el.hidden = n === 0;
      if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    });
    if (qbar) {
      qbar.classList.toggle("show", n > 0);
      var s = $("span", qbar); if (s) s.textContent = n + (n === 1 ? " item" : " items") + " in your quote";
    }
    var pill = $("#formPill");
    if (pill) { pill.hidden = n === 0; var t = $("span", pill); if (t) t.textContent = n + (n === 1 ? " item" : " items") + " from your quote list will be included"; }
  }
  function renderCards() {
    $$(".card").forEach(function (c) {
      var id = c.getAttribute("data-id"), q = qtyOf(id), act = $(".act", c), wa = $(".wa-mini", act);
      var html = q
        ? '<div class="step"><button type="button" data-dec aria-label="Less">−</button><output>' + q + '</output><button type="button" data-inc aria-label="More">+</button></div>'
        : '<button class="add" type="button" data-add aria-label="Add ' + c.getAttribute("data-name") + ' to quote">+ Add<span class="x"> to quote</span></button>';
      var old = $(".add,.step", act); if (old) old.outerHTML = html;
    });
  }
  function refresh(bump) { renderCounts(bump); renderDrawer(); renderCards(); updateForm(); }

  function change(id, d, meta) {
    var f = find(id);
    if (!f && d > 0) { items.push({ id: id, n: meta.n, i: meta.i, q: 1 }); }
    else if (f) { f.q += d; if (f.q < 1) items = items.filter(function (x) { return x.id !== id; }); if (f && f.q > 9999) f.q = 9999; }
    save(); refresh(d > 0);
  }

  function openDrawer() {
    if (!drawer) return; lastFocus = document.activeElement;
    renderDrawer(); drawer.classList.add("open"); scrim.classList.add("open"); document.body.classList.add("lock");
    var c = $("#dClose"); if (c) c.focus();
  }
  function closeDrawer() {
    if (!drawer) return; drawer.classList.remove("open"); scrim.classList.remove("open"); document.body.classList.remove("lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$("[data-open-quote]").forEach(function (b) { b.addEventListener("click", openDrawer); });
  if (scrim) scrim.addEventListener("click", closeDrawer);
  if ($("#dClose")) $("#dClose").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (!drawer || !drawer.classList.contains("open")) return;
    if (e.key === "Escape") closeDrawer();
    if (e.key === "Tab") {   // keep focus inside the drawer
      var f = $$("button,a[href],input,textarea", drawer).filter(function (x) { return !x.disabled && x.offsetParent !== null && x.getAttribute("aria-disabled") !== "true"; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      var row = e.target.closest(".qi"); if (!row) return; var id = row.getAttribute("data-id");
      if (e.target.closest("[data-inc]")) change(id, 1); else if (e.target.closest("[data-dec]")) change(id, -1);
      else if (e.target.closest("[data-rm]")) { items = items.filter(function (x) { return x.id !== id; }); save(); refresh(false); }
    });
    drawer.addEventListener("input", renderDrawerLinksOnly);
    var cl = $("#dClear"); if (cl) cl.addEventListener("click", function () { items = []; save(); refresh(false); });
    [dWa, dMail].forEach(function (a) { if (a) a.addEventListener("click", function (e) { if (a.getAttribute("aria-disabled") === "true") e.preventDefault(); }); });
  }
  function renderDrawerLinksOnly() {
    var has = items.length > 0, msg = has ? drawerMessage() : "";
    if (dWa && has) dWa.href = waUrl(msg);
    if (dMail && has) dMail.href = mailUrl("Quote request: " + items.length + " item" + (items.length > 1 ? "s" : ""), msg);
  }

  /* ── Services shop ─────────────────────────────────────── */
  var grid = $("#grid");
  if (grid) {
    var cards = $$(".card", grid), search = $("#q"), clear = $("#qClear"), countEl = $("#count"), emptyEl = $("#empty"), resetEl = $("#reset");
    var catBtns = $$("button[data-cat]"), cat = "all";
    var norm = function (s) { return (s || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " "); };
    cards.forEach(function (c) { c.setAttribute("data-s", norm(c.getAttribute("data-name") + " " + c.getAttribute("data-kw"))); });
    // category counts
    catBtns.forEach(function (b) {
      var k = b.getAttribute("data-cat"), n = k === "all" ? cards.length : cards.filter(function (c) { return c.getAttribute("data-cat") === k; }).length;
      var em = $("em", b); if (em) em.textContent = n;
    });
    var apply = function (scroll) {
      var terms = norm(search.value).split(" ").filter(Boolean), shown = 0;
      cards.forEach(function (c) {
        var ok = (cat === "all" || c.getAttribute("data-cat") === cat), hay = c.getAttribute("data-s");
        for (var i = 0; ok && i < terms.length; i++) if (hay.indexOf(terms[i]) === -1) ok = false;
        c.hidden = !ok; if (ok) shown++;
      });
      catBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === cat); });
      countEl.textContent = shown + (shown === 1 ? " item" : " items");
      emptyEl.hidden = shown !== 0; clear.hidden = !search.value;
      resetEl.hidden = cat === "all" && !search.value;
      var wa = $("#emptyWa"); if (wa) wa.href = waUrl("Hello Comprint, I'm looking for: " + (search.value.trim() || "something specific") + ". Can you help?");
      if (scroll) { var top = $("#shop").getBoundingClientRect().top + window.scrollY - 70; if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" }); }
    };
    catBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        cat = b.getAttribute("data-cat"); apply(true);
        try { history.replaceState(null, "", cat === "all" ? location.pathname + location.search : "#" + cat); } catch (e) {}
      });
    });
    search.addEventListener("input", function () { apply(false); });
    clear.addEventListener("click", function () { search.value = ""; apply(false); search.focus(); });
    resetEl.addEventListener("click", function () { search.value = ""; cat = "all"; apply(true); });
    // start from ?q=... (home search) or #category
    var qs = new URLSearchParams(location.search).get("q"); if (qs) search.value = qs;
    var h = location.hash.replace("#", ""); if (h && catBtns.some(function (b) { return b.getAttribute("data-cat") === h; })) cat = h;
    apply(false);
    // add / step buttons
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".card"); if (!card) return; var id = card.getAttribute("data-id");
      var meta = { n: card.getAttribute("data-name"), i: card.getAttribute("data-icon") };
      if (e.target.closest("[data-add]") || e.target.closest("[data-inc]")) change(id, 1, meta);
      else if (e.target.closest("[data-dec]")) change(id, -1, meta);
    });
  }

  /* ── Samples filter ────────────────────────────────────── */
  var sm = $$(".sm[data-g]");
  if (sm.length) {
    var fc = $$("[data-f]");
    fc.forEach(function (b) { b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      fc.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      sm.forEach(function (s) { s.hidden = !(f === "all" || s.getAttribute("data-g") === f); });
    }); });
  }

  /* ── Home enquiry form → WhatsApp / email ──────────────── */
  var form = $("#quoteForm"), fWa = $("#fWa"), fMail = $("#fMail");
  function updateForm() {
    if (!form) return;
    var it = $("#f-item").value.trim(), qty = $("#f-qty").value.trim(), det = $("#f-details").value.trim(), nm = $("#f-name").value.trim();
    var t = ["Hello Comprint, I'd like a quote."];
    if (items.length) t.push("Items:\n" + listText());
    if (it) t.push("Also: " + it + (qty ? " x " + qty : ""));
    if (det) t.push("Details: " + det);
    if (nm) t.push("Name: " + nm);
    var msg = t.join("\n");
    fWa.href = waUrl(msg); fMail.href = mailUrl(it ? "Quote request: " + it : "Quote request from comprintltd.com", msg);
  }
  if (form) {
    form.addEventListener("input", updateForm); form.addEventListener("submit", function (e) { e.preventDefault(); });
    var fo = $("#formPill button"); if (fo) fo.addEventListener("click", openDrawer);
  }

  refresh(false);
})();
