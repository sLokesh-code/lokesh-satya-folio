/* main.js — renders the page from window.PROFILE (content.js). Rarely needs editing. */
(function () {
  "use strict";
  var P = window.PROFILE;
  if (!P) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };

  // Tiny DOM helper. Uses textContent only, so content can never inject HTML.
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") el.className = attrs[k]; else el.setAttribute(k, attrs[k]);
    });
    [].concat(kids == null ? [] : kids).forEach(function (c) {
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }
  // Only allow http(s) and mailto links.
  function safe(url) { return /^(https?:|mailto:)/i.test(url || "") ? url : "#"; }
  function ext(url, text) {
    var a = h("a", { href: safe(url) }, text);
    if (/^https?:/i.test(url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  function section(id, title, nodes, cls) {
    var s = $(id); if (!s) return;
    s.className = "sec reveal" + (cls ? " " + cls : "");
    s.appendChild(h("h2", { id: "h-" + id }, title));
    nodes.forEach(function (n) { s.appendChild(n); });
  }
  function chips(list) { return h("div", { class: "chips" }, list.map(function (t) { return h("span", {}, t); })); }

  if (!reduce) document.documentElement.classList.add("js");

  // Hero
  $("hero-name").textContent = P.name;
  $("loc").textContent = P.location;
  $("tagline").textContent = P.tagline;
  $("year").textContent = new Date().getFullYear();
  $("foot-name").textContent = P.name;
  document.title = P.name + " — " + P.roles.slice(0, 2).join(" · ");

  // Stats
  var stats = $("stats");
  (P.stats || []).forEach(function (s) {
    stats.appendChild(h("div", { class: "stat reveal" }, [h("b", {}, s.value), h("span", {}, s.label)]));
  });

  // About
  if ((P.about || []).length) {
    section("about", "About", [h("div", { class: "about" }, P.about.map(function (t) { return h("p", {}, t); }))]);
  }

  // Capabilities
  if ((P.capabilities || []).length) {
    section("capabilities", "Capabilities", [h("div", { class: "grid" }, P.capabilities.map(function (c) {
      return h("div", { class: "card" }, [
        h("span", { class: "tag" }, c.tag), h("h3", {}, c.title),
        h("ul", {}, c.items.map(function (i) { return h("li", {}, i); })),
      ]);
    }))]);
  }

  // Experience
  if ((P.experience || []).length) {
    section("experience", "Experience", [h("div", { class: "log" }, P.experience.map(function (e) {
      return h("div", { class: "entry" }, [
        h("div", { class: "when" }, "[" + e.period + "]"),
        h("h3", {}, [e.role + " ", h("small", {}, "@ " + e.org)]),
        h("ul", {}, e.bullets.map(function (b) {
          return h("li", {}, [h("b", {}, b.label + ": "), b.text]);
        })),
      ]);
    }))]);
  }

  // Projects
  if ((P.projects || []).length) {
    section("projects", "Projects", [h("div", { class: "grid" }, P.projects.map(function (p) {
      var links = [];
      if (p.link) links.push(ext(p.link, "details ↗"));
      if (p.repo) links.push(ext(p.repo, "source ↗"));
      return h("div", { class: "card" }, [
        h("h3", {}, p.name), h("p", {}, p.desc), chips(p.stack || []),
        links.length ? h("div", { class: "links" }, links) : "",
      ]);
    }))]);
  }

  // Blog: hidden entirely while empty
  var blogs = (P.blogs || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
  if (blogs.length) {
    section("blog", "Transmissions", [h("div", { class: "grid" }, blogs.map(function (b) {
      var a = h("a", { class: "card post", href: safe(b.url) }, [
        b.date ? h("time", { datetime: b.date }, b.date) : "",
        h("h3", {}, b.title), b.summary ? h("p", {}, b.summary) : "", chips(b.tags || []),
      ]);
      if (/^https?:/i.test(b.url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      return a;
    }))]);
  } else { $("blog").hidden = true; }

  // Credentials
  var cols = [];
  function col(title, items) {
    if (items && items.length) cols.push(h("div", {}, [h("h3", {}, title), h("ul", {}, items)]));
  }
  col("Certifications", (P.certifications || []).map(function (c) { return h("li", {}, c); }));
  col("Education", (P.education || []).map(function (e) { return h("li", {}, [e.title, h("small", {}, e.org + " · " + e.period)]); }));
  col("Achievements", (P.achievements || []).map(function (a) { return h("li", {}, a); }));
  if (cols.length) section("credentials", "Credentials", [h("div", { class: "cols" }, cols)]);

  // Contact
  var cta = h("div", { class: "cta" }, [
    h("a", { class: "btn primary", href: "mailto:" + P.email }, "Email me"),
    ext(P.linkedin, "LinkedIn"),
  ]);
  cta.lastChild.className = "btn";
  if (P.github) { var g = ext(P.github, "GitHub"); g.className = "btn"; cta.appendChild(g); }
  section("contact", "Contact", [h("div", { class: "contact" }, [
    h("p", {}, "> open channel. Hiring for DevSecOps, DevOps, SRE, platform or MLOps? Let's talk."), cta,
  ])]);

  // Nav links (only for sections that rendered)
  var navList = $("nav-links");
  [["about", "About"], ["capabilities", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["blog", "Blog"], ["contact", "Contact"]]
    .forEach(function (n) {
      var s = $(n[0]);
      if (s && !s.hidden && s.children.length) navList.appendChild(h("li", {}, h("a", { href: "#" + n[0] }, n[1])));
    });

  // Typed role line
  var typed = $("typed");
  if (reduce) { typed.textContent = P.roles.join(" / "); }
  else {
    var ri = 0, ci = 0, del = false;
    (function tick() {
      var word = P.roles[ri];
      ci += del ? -1 : 1;
      typed.textContent = word.slice(0, ci);
      var wait = del ? 35 : 75;
      if (!del && ci === word.length) { del = true; wait = 1600; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % P.roles.length; wait = 350; }
      setTimeout(tick, wait);
    })();
  }

  // Reveal on scroll + active nav link
  if ("IntersectionObserver" in window) {
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { rio.observe(el); });

    var links = {};
    [].forEach.call(navList.querySelectorAll("a"), function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          links[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(links).forEach(function (id) { nio.observe($(id)); });
  } else {
    document.documentElement.classList.remove("js");
  }

  // Matrix rain
  var cv = $("rain"), ctx = cv.getContext("2d");
  var glyphs = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789<>/{}$#=+".split("");
  var size = 16, drops = [], running = false, visible = true, timer = null;
  function resize() {
    var r = cv.parentNode.getBoundingClientRect();
    cv.width = r.width; cv.height = r.height;
    drops = new Array(Math.ceil(r.width / size)).fill(0).map(function () { return Math.random() * -50; });
  }
  function draw() {
    ctx.fillStyle = "rgba(5,7,10,0.12)"; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#00ff9c"; ctx.font = size + "px monospace";
    for (var i = 0; i < drops.length; i++) {
      ctx.fillText(glyphs[(Math.random() * glyphs.length) | 0], i * size, drops[i] * size);
      if (drops[i] * size > cv.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  function start() { if (!running && visible && !document.hidden && !reduce) { running = true; timer = setInterval(draw, 55); } }
  function stop() { running = false; clearInterval(timer); }
  resize();
  if (reduce) { for (var k = 0; k < 40; k++) draw(); }   // one static frame, no animation
  else {
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(cv.parentNode);
    }
  }
})();
