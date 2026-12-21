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

  // ---------------------------------------------------------------------------
  // Hero demo: secure network diagram + firewall log (events come from content.js)
  // ---------------------------------------------------------------------------
  (function demo() {
    var D = P.demo, box = $("demo-diagram");
    if (!D || !box || !(D.events || []).length) { var d = $("demo"); if (d) d.hidden = true; return; }

    var NS = "http://www.w3.org/2000/svg";
    function s(tag, attrs, kids) {
      var el = document.createElementNS(NS, tag);
      Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      [].concat(kids == null ? [] : kids).forEach(function (c) {
        el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
      return el;
    }

    // Layout (viewBox 600 x 250). Node: [x, y, label, kind]
    var N = {
      user: [50, 75, "users", "ext"],
      attacker: [50, 180, "attacker", "bad"],
      waf: [160, 128, "WAF · FW", "fw"],
      alb: [280, 128, "ALB", ""],
      app: [401, 128, "app · ECS", ""],
      db: [528, 128, "database", ""],
    };
    // Routes: points (node names or [x,y]) and where the ✓/✕ flag appears.
    var ROUTES = {
      "user-app": { pts: ["user", "waf", "alb", "app"], flag: [401, 100] },
      "app-db": { pts: ["app", "db"], flag: [528, 100] },
      "attacker-edge": { pts: ["attacker", [121, 140]], flag: [160, 100] },
      "attacker-db": { pts: ["attacker", [130, 232], [440, 232], [474, 196]], flag: [474, 184] },
    };
    function pt(p) { return typeof p === "string" ? [N[p][0], N[p][1]] : p; }

    var svg = s("svg", { viewBox: "0 0 600 250", role: "img", "aria-labelledby": "dg-t dg-d" }, [
      s("title", { id: "dg-t" }, "Secure AWS network: defense in depth"),
      s("desc", { id: "dg-d" }, "Internet traffic passes a WAF and firewall, then a load balancer in a public subnet, an app in a private subnet, and a database in an isolated subnet. Attack traffic is blocked at the edge or at the isolated subnet."),
    ]);
    // Zones
    svg.appendChild(s("text", { x: 50, y: 22, class: "zlabel", "text-anchor": "middle" }, "INTERNET"));
    svg.appendChild(s("rect", { x: 220, y: 10, width: 372, height: 230, rx: 8, class: "vpc" }));
    svg.appendChild(s("text", { x: 232, y: 28, class: "zlabel vpc-l" }, "VPC"));
    [[232, 96, "public subnet"], [346, 110, "private subnet"], [474, 108, "isolated subnet"]].forEach(function (z) {
      svg.appendChild(s("rect", { x: z[0], y: 40, width: z[1], height: 180, rx: 6, class: "zone" }));
      svg.appendChild(s("text", { x: z[0] + z[1] / 2, y: 212, class: "zlabel", "text-anchor": "middle" }, z[2]));
    });
    // Wires (drawn under the boxes)
    [["user", "waf"], ["attacker", "waf"], ["waf", "alb"], ["alb", "app"], ["app", "db"]].forEach(function (w) {
      var a = pt(w[0]), b = pt(w[1]);
      svg.appendChild(s("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: "wire" }));
    });
    // Nodes
    Object.keys(N).forEach(function (k) {
      var n = N[k];
      svg.appendChild(s("g", { class: "node " + n[3] }, [
        s("rect", { x: n[0] - 39, y: n[1] - 19, width: 78, height: 38, rx: 5 }),
        s("text", { x: n[0], y: n[1] + 4, "text-anchor": "middle" }, n[2]),
      ]));
    });
    var layer = s("g", {}), flags = s("g", {});
    svg.appendChild(layer); svg.appendChild(flags);
    box.appendChild(svg);

    var logEl = $("demo-log"), cmdEl = $("demo-cmd");
    var nAllow = 0, nDeny = 0;
    function isOk(ev) { return /^allow/i.test(ev.verdict); }
    function log(ev) {
      var ok = isOk(ev);
      logEl.appendChild(h("div", { class: "ln" }, [
        h("span", { class: "v " + (ok ? "ok" : "bad") }, ok ? "ALLOW" : "DENY "),
        " " + ev.log,
        ev.why ? h("span", { class: "why" }, "  # " + ev.why) : "",
      ]));
      while (!reduce && logEl.children.length > 5) logEl.removeChild(logEl.firstChild);
      if (ok) nAllow++; else nDeny++;
      $("n-allow").textContent = nAllow; $("n-deny").textContent = nDeny;
    }
    function flag(route, ok, still) {
      var f = s("text", { x: route.flag[0], y: route.flag[1], "text-anchor": "middle", class: "flag " + (ok ? "ok" : "bad") + (still ? " still" : "") }, ok ? "✓ ALLOW" : "✕ DENY");
      flags.appendChild(f);
      if (!still) setTimeout(function () { f.remove(); }, 1500);
    }

    // Reduced motion: static picture + full log, no animation.
    if (reduce) {
      cmdEl.textContent = D.command;
      var seen = {};
      D.events.forEach(function (ev) {
        log(ev);
        var r = ROUTES[ev.path];
        if (r && !seen[ev.path]) { seen[ev.path] = 1; flag(r, isOk(ev), true); }
      });
      logEl.classList.add("all");
      return;
    }

    // Pause while the hero is off-screen or the tab is hidden.
    var active = true, onScreen = true, resume = null;
    function setActive() {
      active = onScreen && !document.hidden;
      if (active && resume) { var r = resume; resume = null; r(); }
    }
    function wait(ms, fn) { setTimeout(function () { if (active) fn(); else resume = fn; }, ms); }
    document.addEventListener("visibilitychange", setActive);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; setActive(); }).observe($("top"));
    }

    function play(i) {
      var ev = D.events[i % D.events.length], route = ROUTES[ev.path], ok = isOk(ev);
      if (!route) { log(ev); return wait(1200, function () { play(i + 1); }); }
      var pts = route.pts.map(pt), lens = [], total = 0;
      for (var k = 1; k < pts.length; k++) {
        var l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
        lens.push(l); total += l;
      }
      var dot = s("circle", { r: 5, cx: pts[0][0], cy: pts[0][1], class: "pkt " + (ok ? "ok" : "bad") });
      layer.appendChild(dot);
      var dur = Math.max(900, total * 4.5), t = 0, last = null;
      function at(f) {
        var d = f * total;
        for (var j = 0; j < lens.length; j++) {
          if (d <= lens[j] || j === lens.length - 1) {
            var r = lens[j] ? Math.min(d / lens[j], 1) : 1;
            return [pts[j][0] + (pts[j + 1][0] - pts[j][0]) * r, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * r];
          }
          d -= lens[j];
        }
      }
      function frame(ts) {
        if (!active) { resume = function () { last = null; requestAnimationFrame(frame); }; return; }
        if (last !== null) t += Math.min(ts - last, 50);
        last = ts;
        var p = at(Math.min(t / dur, 1));
        dot.setAttribute("cx", p[0]); dot.setAttribute("cy", p[1]);
        if (t < dur) { requestAnimationFrame(frame); return; }
        flag(route, ok, false);
        log(ev);
        setTimeout(function () { dot.remove(); }, ok ? 200 : 600);
        wait(1400, function () { play(i + 1); });
      }
      requestAnimationFrame(frame);
    }

    // Type the command, then start the event loop.
    var c = 0;
    (function typeCmd() {
      cmdEl.textContent = D.command.slice(0, ++c);
      if (c < D.command.length) wait(28, typeCmd); else wait(500, function () { play(0); });
    })();
  })();
})();
