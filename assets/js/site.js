/* IHMI — shared header, footer, theme switcher and small interactions.
   Works from file:// and from any static host (GitHub Pages, NIC, etc.). */
(function () {
  var root = document.documentElement;
  root.classList.remove("no-js");
  var base = root.getAttribute("data-base") || "";   // "" for top-level pages, "../" for sub-folders
  var page = root.getAttribute("data-page") || "";

  /* ---------- theme ---------- */
  // Launch theme is "institute". Set SHOW_SWITCHER to true to bring back the
  // floating theme picker; ?theme=heritage|institute|biodigital still previews a theme.
  var DEFAULT_THEME = "institute";
  var SHOW_SWITCHER = false;
  var THEMES = [["heritage", "Heritage"], ["institute", "Institute"], ["biodigital", "Bio-digital"]];
  function getTheme() { if (!SHOW_SWITCHER) return null; try { return localStorage.getItem("ihmi-theme"); } catch (e) { return null; } }
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("ihmi-theme", t); } catch (e) {}
    document.querySelectorAll(".theme-switch button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.t === t ? "true" : "false"); });
  }
  var params = new URLSearchParams(location.search);
  var initial = params.get("theme") || getTheme() || DEFAULT_THEME;
  root.setAttribute("data-theme", initial);

  /* ---------- nav ---------- */
  var NAV = [
    ["index.html", "Home", "home"],
    ["about.html", "About", "about"],
    ["study.html", "The Study", "study"],
    ["communities.html", "Communities", "communities"],
    ["learn/index.html", "Learn", "learn"],
    ["resource.html", "Data & Resources", "resource"],
    ["team.html", "People", "team"],
    ["outreach.html", "Outreach", "outreach"],
    ["future.html", "Future", "future"]
  ];
  var links = NAV.map(function (n) {
    return '<li><a href="' + base + n[0] + '"' + (page === n[2] ? ' aria-current="page"' : "") + ">" + n[1] + "</a></li>";
  }).join("");

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<div class="wrap nav">' +
    '<a class="brand" href="' + base + 'index.html"><img src="' + base + 'assets/img/logos/ihmi-logo-square.jpg" alt="IHMI logo" width="64" height="64">' +
    "<span><b>IHMI</b><small>Indian Human Microbiome Initiative</small></span></a>" +
    '<nav aria-label="Main"><ul class="nav-links" id="navlinks">' + links + "</ul></nav>" +
    '<img class="nav-dbt" src="' + base + 'assets/img/logos/dbt.png" alt="Department of Biotechnology, Government of India">' +
    '<button class="menu-btn" aria-controls="navlinks" aria-expanded="false" aria-label="Open menu">' +
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    "</div>";
  document.body.prepend(header);

  var btn = header.querySelector(".menu-btn"), ul = header.querySelector(".nav-links");
  btn.addEventListener("click", function () {
    var open = ul.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { ul.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });

  /* ---------- footer ---------- */
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="wrap"><div class="foot-grid">' +
    '<div><div class="foot-brand"><img src="' + base + 'assets/img/logos/ihmi-logo-square.jpg" alt=""><div><b style="color:#fff;font-size:1.1rem">Indian Human Microbiome Initiative</b><br>A national reference for India\'s gut microbiome</div></div>' +
    "<p>Funded by the Department of Biotechnology, Ministry of Science and Technology, Government of India.<br>Sanction order BT/PR23968/BRB/10/1602/2017, dated 9 March 2020.<br>Nodal institute: BRIC–National Centre for Cell Science, Pune.</p></div>" +
    '<div><h4>Project</h4><ul><li><a href="' + base + 'about.html">About IHMI</a></li><li><a href="' + base + 'study.html">Study design</a></li><li><a href="' + base + 'communities.html">Communities</a></li><li><a href="' + base + 'team.html">People &amp; partners</a></li><li><a href="' + base + 'future.html">Future directions</a></li></ul></div>' +
    '<div><h4>Learn</h4><ul><li><a href="' + base + 'learn/microbiome.html">What is the gut microbiome?</a></li><li><a href="' + base + 'learn/diet.html">Diet and microbes</a></li><li><a href="' + base + 'learn/why-india.html">Why India-specific?</a></li><li><a href="' + base + 'learn/therapeutics.html">Towards therapeutics</a></li><li><a href="' + base + 'learn/faq.html">FAQ &amp; ethics</a></li></ul></div>' +
    '<div><h4>Researchers</h4><ul><li><a href="' + base + 'resource.html">Data &amp; resources</a></li><li><a href="' + base + 'resource.html#access">Request data access</a></li><li><a href="' + base + 'resource.html#protocols">Protocols (SOPs)</a></li><li><a href="' + base + 'outreach.html">Outreach &amp; media</a></li><li><a href="mailto:dhiraj.dhotre@nccs.res.in">Contact the team</a></li></ul></div>' +
    "</div>" +
    '<div class="foot-bottom"><span>© ' + new Date().getFullYear() + ' IHMI Consortium. Text available under CC BY 4.0 unless noted.</span><span>Figures current as of ' + ((window.IHMI && IHMI.asOf) || "") + "</span></div></div>";
  document.body.appendChild(footer);

  /* ---------- theme switcher ---------- */
  var sw = document.createElement("div");
  sw.className = "theme-switch";
  sw.setAttribute("role", "group");
  sw.setAttribute("aria-label", "Design theme");
  sw.innerHTML = "<span>Theme</span>" + THEMES.map(function (t) { return '<button type="button" data-t="' + t[0] + '">' + t[1] + "</button>"; }).join("");
  if (SHOW_SWITCHER) {
    document.body.appendChild(sw);
    sw.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setTheme(b.dataset.t); });
    setTheme(initial);
  } else {
    root.setAttribute("data-theme", initial);
  }

  /* ---------- helpers ---------- */
  function fmt(n) { return n.toLocaleString("en-IN"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  window.IHMIfmt = fmt;

  /* stats: <div data-stats="stats|heroStats"></div> */
  document.querySelectorAll("[data-stats]").forEach(function (el) {
    var list = (window.IHMI && IHMI[el.dataset.stats]) || [];
    var limit = +el.dataset.limit || list.length;
    el.innerHTML = list.slice(0, limit).map(function (s) {
      return '<div class="stat"><div class="num" data-count="' + s.num + '" data-suffix="' + (s.suffix || "") + '">' + fmt(s.num) + (s.suffix || "") + "</div>" +
        '<div class="label">' + esc(s.label) + "</div>" + (s.note && !el.hasAttribute("data-nonote") ? '<div class="note">' + esc(s.note) + "</div>" : "") + "</div>";
    }).join("");
  });

  /* zones: <div data-zones></div> */
  document.querySelectorAll("[data-zones]").forEach(function (el) {
    el.innerHTML = (IHMI.zones || []).map(function (z) {
      return '<div class="card zone" style="--z:' + z.color + '"><h3>' + esc(z.name) + " <small>" + z.communities.length + " communities</small></h3>" +
        '<p class="muted" style="font-size:.88rem;margin-bottom:8px">Field lead: ' + esc(z.lead) + '</p><ul class="comm">' +
        z.communities.map(function (c) {
          return '<li><span class="code">' + esc(c.code) + "</span>" + '<span class="st">' + (c.tribal ? '<span class="tag-tribal">Tribal</span>' : "Non-tribal") + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("");
  });

  /* people: <div data-people></div> — square photo grid; click a card to open the bio below its row */
  document.querySelectorAll("[data-people]").forEach(function (el) {
    var instById = {};
    IHMI.institutes.forEach(function (i) { instById[i.id] = i; });
    var order = IHMI.institutes.map(function (i) { return i.id; });
    var people = IHMI.investigators.slice().sort(function (a, b) { return order.indexOf(a.inst) - order.indexOf(b.inst); });
    var used = order.filter(function (id) { return people.some(function (p) { return p.inst === id; }); });

    var filters = '<div class="pf" role="group" aria-label="Filter by institution"><button type="button" aria-pressed="true" data-f="">All</button>' +
      used.map(function (id) { return '<button type="button" aria-pressed="false" data-f="' + id + '">' + esc(instById[id].short) + "</button>"; }).join("") + "</div>";

    var cards = people.map(function (p, i) {
      var initials = p.name.replace(/^(Dr|Prof)\.?\s+/i, "").split(/\s+/).map(function (w) { return w[0]; }).filter(Boolean).slice(0, 2).join("");
      var inst = instById[p.inst] || {};
      var ph = p.photo ? '<img src="' + base + p.photo + '" alt="" loading="lazy" width="400" height="400">' : '<span class="pc-ini" aria-hidden="true">' + initials + "</span>";
      return '<li class="pc" data-inst="' + p.inst + '"><button type="button" class="pc-btn" aria-expanded="false" aria-controls="pc-panel" data-i="' + i + '">' +
        '<span class="pc-ph">' + ph + "</span>" +
        '<span class="pc-txt"><span class="pc-name">' + esc(p.name) + '</span><span class="pc-role">' + esc(p.short || "") + '</span><span class="pc-inst">' + esc(inst.short || "") + " · " + esc(inst.city || "") + "</span></span>" +
        '<span class="pc-plus" aria-hidden="true"></span></button></li>';
    }).join("");

    el.innerHTML = filters + '<ul class="pgrid">' + cards + "</ul>";
    var grid = el.querySelector(".pgrid");
    var panel = document.createElement("li");
    panel.className = "pc-panel"; panel.id = "pc-panel"; panel.setAttribute("role", "region"); panel.tabIndex = -1;
    var openBtn = null;

    function close(focusBack) {
      if (!openBtn) return;
      openBtn.setAttribute("aria-expanded", "false"); openBtn.closest(".pc").classList.remove("open");
      if (panel.parentNode) panel.parentNode.removeChild(panel);
      if (focusBack) openBtn.focus();
      openBtn = null;
    }
    function open(btn) {
      var p = people[+btn.dataset.i], inst = instById[p.inst] || {};
      close(false);
      openBtn = btn; btn.setAttribute("aria-expanded", "true"); btn.closest(".pc").classList.add("open");
      panel.setAttribute("aria-label", p.name);
      panel.innerHTML = '<button type="button" class="pc-close" aria-label="Close">×</button>' +
        '<div class="pc-p-head"><h3>' + esc(p.name) + '</h3><div class="pc-role">' + esc(p.short || "") + '</div><div class="pc-aff">' + esc(p.title) + "</div></div>" +
        '<div class="pc-p-body"><p>' + esc(p.bio) + '</p><p class="role"><b>Role in IHMI:</b> ' + esc(p.role) + "</p>" +
        '<p class="pc-links">' + (inst.url ? '<a href="' + inst.url + '" target="_blank" rel="noopener">' + esc(inst.name) + " ↗</a>" : "") +
        (p.scholar ? '<a href="' + p.scholar + '" target="_blank" rel="noopener">Google Scholar ↗</a>' : "") + "</p></div>";
      // insert after the last visible card in the clicked card's row
      var li = btn.closest(".pc"), top = li.offsetTop, after = li;
      Array.prototype.forEach.call(grid.querySelectorAll(".pc:not([hidden])"), function (c) { if (c.offsetTop === top) after = c; });
      after.parentNode.insertBefore(panel, after.nextSibling);
      panel.querySelector(".pc-close").addEventListener("click", function () { close(true); });
      panel.focus({ preventScroll: true });
      var r = panel.getBoundingClientRect();
      if (r.bottom > window.innerHeight) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest(".pc-btn"); if (!btn) return;
      if (btn === openBtn) close(true); else open(btn);
    });
    el.addEventListener("keydown", function (e) { if (e.key === "Escape" && openBtn) close(true); });
    var rw = window.innerWidth;
    window.addEventListener("resize", function () { if (window.innerWidth !== rw) { rw = window.innerWidth; if (openBtn) { var b = openBtn; close(false); open(b); } } });

    el.querySelectorAll(".pf button").forEach(function (b) {
      b.addEventListener("click", function () {
        close(false);
        el.querySelectorAll(".pf button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var f = b.dataset.f;
        grid.querySelectorAll(".pc").forEach(function (c) { c.hidden = !!f && c.dataset.inst !== f; });
      });
    });
  });

  document.querySelectorAll("[data-groups]").forEach(function (el) {
    el.innerHTML = IHMI.groups.map(function (g) { return '<div class="card"><h3>' + esc(g.name) + "</h3><p>" + esc(g.members) + "</p></div>"; }).join("");
  });

  document.querySelectorAll("[data-partners]").forEach(function (el) {
    el.innerHTML = IHMI.institutes.filter(function (i) { return i.logo; }).map(function (i) {
      return '<a href="' + i.url + '" target="_blank" rel="noopener" title="' + esc(i.name) + '"><img src="' + base + i.logo + '" alt="' + esc(i.name) + '" loading="lazy"></a>';
    }).join("") + '<a href="https://dbtindia.gov.in/" target="_blank" rel="noopener" title="Department of Biotechnology"><img src="' + base + 'assets/img/logos/dbt.png" alt="Department of Biotechnology" loading="lazy"></a>';
  });

  /* ---------- count-up + reveal ---------- */
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function countUp(el) {
    var target = +el.dataset.count, suf = el.dataset.suffix || "", t0 = null, dur = 1400;
    if (reduce || !target) return;
    function tick(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e)) + suf; if (p < 1) requestAnimationFrame(tick); }
    el.textContent = "0" + suf; requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        en.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal, [data-stats]").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- hero slideshow ---------- */
  var slides = document.querySelectorAll(".hero-slides img");
  if (slides.length > 1) {
    var i = 0, dots = document.querySelector(".hero-dots"), cap = document.querySelector(".hero-caption"), timer;
    if (dots) dots.innerHTML = Array.prototype.map.call(slides, function (_, k) { return '<button type="button" aria-label="Show image ' + (k + 1) + '"></button>'; }).join("");
    function show(k) {
      slides[i].classList.remove("on"); if (dots) dots.children[i].classList.remove("on");
      i = k; slides[i].classList.add("on"); if (dots) dots.children[i].classList.add("on");
      if (cap) cap.textContent = slides[i].dataset.caption || "";
    }
    show(0);
    if (!reduce) timer = setInterval(function () { show((i + 1) % slides.length); }, 6500);
    if (dots) dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; clearInterval(timer); show(Array.prototype.indexOf.call(dots.children, b)); });
  }

  /* ---------- sliding carousels (.carousel) ---------- */
  document.querySelectorAll(".carousel").forEach(function (box) {
    var track = box.querySelector(".carousel-track"), imgs = track.querySelectorAll("img"), n = imgs.length;
    var cap = box.querySelector(".carousel-cap"), dots = box.querySelector(".carousel-dots"), k = 0, timer = null, paused = false;
    if (dots) dots.innerHTML = Array.prototype.map.call(imgs, function (_, j) { return '<button type="button" aria-label="Show image ' + (j + 1) + '"></button>'; }).join("");
    function go(j) {
      k = (j + n) % n;
      track.style.transform = "translateX(" + (-100 * k) + "%)";
      if (cap) cap.textContent = imgs[k].dataset.caption || "";
      if (dots) Array.prototype.forEach.call(dots.children, function (d, x) { d.classList.toggle("on", x === k); });
    }
    function start() { if (reduce || n < 2) return; clearInterval(timer); timer = setInterval(function () { if (!paused && !document.hidden) go(k + 1); }, 4500); }
    go(0); start();
    box.querySelector(".prev").addEventListener("click", function () { go(k - 1); start(); });
    box.querySelector(".next").addEventListener("click", function () { go(k + 1); start(); });
    if (dots) dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { go(Array.prototype.indexOf.call(dots.children, b)); start(); } });
    box.addEventListener("mouseenter", function () { paused = true; });
    box.addEventListener("mouseleave", function () { paused = false; });
    box.addEventListener("focusin", function () { paused = true; });
    box.addEventListener("focusout", function () { paused = false; });
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(k + (dx < 0 ? 1 : -1)); start(); } x0 = null; });
  });

  /* ---------- click-to-load YouTube (no tracking until click) ---------- */
  document.querySelectorAll("[data-youtube]").forEach(function (box) {
    var b = box.querySelector(".play");
    if (!b) return;
    b.addEventListener("click", function () {
      box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + box.dataset.youtube + '?autoplay=1&start=' + (box.dataset.start || 0) +
        '" title="IHMI documentary" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  });

  /* ---------- gallery lightbox ---------- */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
    document.querySelectorAll(".gallery button").forEach(function (b) {
      b.addEventListener("click", function () {
        var im = b.querySelector("img"); lbImg.src = im.src; lbImg.alt = im.alt; lbCap.textContent = im.alt; lb.classList.add("open"); lb.querySelector("button").focus();
      });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest("button")) lb.classList.remove("open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
  }
})();
