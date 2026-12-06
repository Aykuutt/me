(() => {
  const P = window.PORTFOLIO || PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.5 18.3 4.8 18.3 4.8c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>',
  };

  const initials = P.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toLocaleUpperCase("tr");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  const animate = hasGsap && !reduce;

  // ---------- Render ----------
  document.title = `${P.name} — ${P.title}`;
  $("logo").innerHTML = `${esc(P.name.split(" ")[0])}<span>.</span>`;
  $("heroName").textContent = P.name;
  $("heroLoc").textContent = P.location || "";
  $("avatar").innerHTML = P.photo ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}">` : `<span>${esc(initials)}</span>`;
  if (P.cv) { $("cvBtn").href = P.cv; $("cvBtn").hidden = false; }

  if (P.band && P.band.image) {
    $("band").hidden = false;
    $("bandBg").style.backgroundImage = `url("${encodeURI(P.band.image)}")`;
    $("bandText").textContent = P.band.text || "";
  }

  const c = P.contact || {};
  const socials = [
    c.github && `<a href="${esc(c.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>`,
    c.linkedin && `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>`,
    c.email && `<a href="mailto:${esc(c.email)}" aria-label="E-posta">${ICONS.email}</a>`,
  ].filter(Boolean).join("");
  $("heroSocials").innerHTML = socials;
  $("contactSocials").innerHTML = socials;

  const [first, ...restAbout] = P.about;
  $("statement").innerHTML = first.split(" ").map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
  $("aboutText").innerHTML = restAbout.map((p) => `<p class="reveal">${esc(p)}</p>`).join("");
  $("stats").innerHTML = P.stats
    .map((s) => `<div class="stat reveal"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
  $("counters").innerHTML = (P.counters || [])
    .map((k) => `<div class="counter reveal"><b data-to="${Number(k.value)}">${Number(k.value)}</b><span>${esc(k.label)}</span></div>`).join("");

  $("skillsList").innerHTML = (P.skillGroups || [])
    .map((g) => `<div class="skill-group reveal"><h3>${esc(g.name)}</h3>
      <div class="chips">${g.items.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>`).join("");

  $("timeline").innerHTML = P.experience
    .map((e) => `<li class="reveal"><span class="period">${esc(e.period)}</span>
      <h3>${esc(e.role)} <small>· ${esc(e.place)}</small></h3><p>${esc(e.text)}</p></li>`).join("");

  $("projectsGrid").innerHTML = P.projects
    .map((p) => `<article class="project${p.image ? " has-img" : ""}">
      ${p.image ? `<a class="project-img" href="${esc(p.demo || p.repo || p.image)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${esc(p.image)}" alt="" loading="lazy"></a>` : ""}
      <div class="project-top"><span class="folder">❮/❯</span><div class="project-links">
        ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} kaynak kodu">${ICONS.github}</a>` : ""}
        ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} canlı demo">${ICONS.external}</a>` : ""}
      </div></div>
      <h3>${esc(p.name)}</h3><p>${esc(p.text)}</p>
      <div class="tags">${(p.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    </article>`).join("");

  $("footerText").textContent = `© ${new Date().getFullYear()} ${P.name}. Tüm hakları saklıdır.`;

  // ---------- Typing effect ----------
  const roles = P.roles && P.roles.length ? P.roles : [P.title];
  const typed = $("typed");
  if (reduce) typed.textContent = roles[0];
  else {
    let r = 0, i = 0, del = false;
    const tick = () => {
      const word = roles[r];
      i += del ? -1 : 1;
      typed.textContent = word.slice(0, i);
      let wait = del ? 45 : 90;
      if (!del && i === word.length) { del = true; wait = 1600; }
      else if (del && i === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, animate ? 1200 : 0);
  }

  // ---------- Theme ----------
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  $("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", root.dataset.theme);
  });

  // ---------- Nav ----------
  const nav = $("nav"), toggle = $("navToggle"), links = $("navLinks");
  const setOpen = (o) => { links.classList.toggle("open", o); toggle.classList.toggle("open", o); toggle.setAttribute("aria-expanded", o); };
  toggle.addEventListener("click", () => setOpen(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

  // ---------- Reveal + active link ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const navMap = new Map([...links.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a]));
  const secIo = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navMap.forEach((a) => a.classList.remove("active"));
      navMap.get(en.target.id)?.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => secIo.observe(s));

  // ---------- Contact form ----------
  $("contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, status = $("formStatus");
    const data = Object.fromEntries(new FormData(form));
    if (c.formEndpoint) {
      status.textContent = "Gönderiliyor…";
      try {
        const res = await fetch(c.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        if (!res.ok) throw new Error(res.status);
        status.textContent = "Teşekkürler! Mesajın ulaştı.";
        form.reset();
      } catch {
        status.textContent = "Bir hata oluştu, lütfen e-posta ile ulaş.";
      }
    } else {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      location.href = `mailto:${c.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = "E-posta uygulaman açılıyor…";
    }
  });

  if (!animate) return; // GSAP yüklenemediyse ya da hareket azaltma açıksa site sade haliyle çalışır

  // =================== EFEKTLER ===================
  gsap.registerPlugin(ScrollTrigger);

  // 0 · Akıcı kaydırma (Lenis)
  let lenis = null;
  if (typeof Lenis !== "undefined") {
    lenis = window.lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        const target = id.length > 1 && document.querySelector(id);
        if (!target && id !== "#home") return;
        e.preventDefault();
        lenis.scrollTo(target || 0, { offset: -56, duration: 1.4 });
      });
    });
  }

  // İlerleme çubuğu
  gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  // 1 · Harf harf gelen isim
  const nameEl = $("heroName");
  nameEl.setAttribute("aria-label", P.name);
  nameEl.innerHTML = [...P.name].map((ch) => ch === " " ? " " : `<span class="ch" aria-hidden="true">${esc(ch)}</span>`).join("");
  gsap.from("#heroName .ch", { yPercent: 110, rotate: 10, opacity: 0, duration: 0.9, ease: "back.out(1.6)", stagger: 0.045, delay: 0.15 });
  gsap.from([".hero-hello", ".hero-role", ".hero-loc", ".hero-actions", "#heroSocials"], { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, delay: 0.6, ease: "power3.out" });
  gsap.from("#avatar", { scale: 0.85, opacity: 0, duration: 1.1, delay: 0.3, ease: "power3.out" });

  // 2 · Parallax bant
  if (!$("band").hidden) {
    gsap.fromTo("#bandBg", { yPercent: -10 }, { yPercent: 10, ease: "none",
      scrollTrigger: { trigger: "#band", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from("#bandText", { scale: 0.85, opacity: 0, ease: "none",
      scrollTrigger: { trigger: "#band", start: "top 70%", end: "center center", scrub: true } });
  }

  // 5 · Kaydırdıkça aydınlanan yazı
  gsap.to("#statement .w", { opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: "#statement", start: "top 80%", end: "bottom 45%", scrub: true } });

  // 7 · Sayarak artan sayılar
  document.querySelectorAll(".counter b").forEach((b) => {
    const o = { v: 0 }, to = +b.dataset.to;
    b.textContent = "0";
    gsap.to(o, { v: to, duration: 1.8, ease: "power2.out", onUpdate: () => (b.textContent = Math.round(o.v)),
      scrollTrigger: { trigger: b, start: "top 90%", toggleActions: "play none none none" } });
  });

  // 9 · Çizilen zaman çizelgesi
  const tl = $("timeline");
  gsap.fromTo(tl, { "--draw": 0 }, { "--draw": 1, ease: "none",
    scrollTrigger: { trigger: tl, start: "top 75%", end: "bottom 55%", scrub: true } });

  // 6 · Sabitlenip yana kayan projeler (sadece masaüstü)
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (min-height: 620px)", () => {
    const section = $("projects"), track = $("projectsGrid");
    section.classList.add("is-horizontal");
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const tween = gsap.to(track, { x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: section, pin: true, scrub: 1, end: () => "+=" + dist(), invalidateOnRefresh: true } });
    ScrollTrigger.refresh();
    return () => { tween.scrollTrigger?.kill(); tween.kill(); gsap.set(track, { clearProps: "transform" }); section.classList.remove("is-horizontal"); };
  });

  // 8 · Mıknatıslı butonlar + fare ışığı (sadece fare olan cihazlarda)
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const glowX = gsap.quickTo("#glow", "left", { duration: 0.6, ease: "power3.out" });
    const glowY = gsap.quickTo("#glow", "top", { duration: 0.6, ease: "power3.out" });
    const magnets = [...document.querySelectorAll(".magnet")];
    addEventListener("mousemove", (e) => {
      glowX(e.clientX); glowY(e.clientY);
      magnets.forEach((m) => {
        const r = m.getBoundingClientRect();
        if (!r.width) return;
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const near = Math.hypot(dx, dy) < 110;
        gsap.to(m, { x: near ? dx * 0.3 : 0, y: near ? dy * 0.3 : 0, duration: 0.4, ease: "power3.out" });
      });
    }, { passive: true });
  }

  addEventListener("load", () => ScrollTrigger.refresh());
})();
