(() => {
  const P = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const ytThumb = id => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const localThumb = id => `assets/thumbs/${id}.jpg`;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* dados fixos */
  document.querySelectorAll("[data-anos]").forEach(e => (e.textContent = P.anosEditando));
  document.querySelectorAll("[data-idade]").forEach(e => (e.textContent = P.idade));
  $("#year").textContent = new Date().getFullYear();

  /* nav */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- player ---------- */
  const dlg = $("#player"), frame = $("#player-frame");
  function openPlayer(src) {
    const vertical = src.formato === "vertical";
    dlg.classList.toggle("vertical", vertical);
    if (src.drive) {
      frame.innerHTML = `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(src.drive)}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(src.titulo)}"></iframe>`;
    } else if (src.youtube) {
      if (location.protocol === "file:") { // YouTube bloqueia embeds abertos direto do disco
        window.open(`https://www.youtube.com/watch?v=${src.youtube}`, "_blank", "noopener");
        return;
      }
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${src.youtube}?autoplay=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${esc(src.titulo)}"></iframe>`;
    } else if (src.mp4) {
      frame.innerHTML = `<video src="${esc(src.mp4)}" controls autoplay playsinline></video>`;
    } else return;
    frame.appendChild(closeBtn);
    dlg.showModal();
  }
  const closePlayer = () => { dlg.close(); };
  dlg.addEventListener("close", () => (frame.innerHTML = ""));
  const closeBtn = document.createElement("button");
  closeBtn.className = "player-close"; closeBtn.setAttribute("aria-label", "Fechar"); closeBtn.textContent = "✕";
  closeBtn.onclick = closePlayer;
  dlg.addEventListener("click", e => { if (e.target === dlg) closePlayer(); });

  /* ---------- cards de trabalho ---------- */
  const canHover = matchMedia("(hover: hover)").matches;
  const capaDe = w => w.capa || (w.video ? `assets/previews/${w.video}.jpg` : w.youtube ? ytThumb(w.youtube) : "");
  const previewDe = w => w.preview || (w.video ? `assets/previews/${w.video}.mp4` : "");
  // no celular (sem hover), a prévia toca sozinha quando o card está na tela
  const autoIO = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector("video.prev"); if (!v) return;
    e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: 0.6 });

  function workCard(w, { autoplay = false } = {}) {
    const capa = capaDe(w), prev = previewDe(w);
    let media = capa ? `<img src="${esc(capa)}" alt="" loading="lazy">` : "";
    if (prev) media += `<video class="prev" src="${esc(prev)}" muted loop playsinline preload="${autoplay ? "auto" : "none"}"${autoplay ? " autoplay" : ""}></video>`;
    else if (!capa && w.mp4) media = `<video src="${esc(w.mp4)}#t=0.5" muted playsinline preload="metadata"></video>`;
    const tags = (w.tags || []).map(t => `<span>${esc(t)}</span>`).join("");
    const btn = document.createElement("button");
    btn.className = "card" + (autoplay ? " playing" : "");
    btn.setAttribute("aria-label", `Assistir: ${w.titulo || "vídeo"}`);
    btn.innerHTML = `${media}<span class="play-dot">${PLAY}</span>
      ${w.duracao ? `<span class="badge">${esc(w.duracao)}</span>` : ""}
      <span class="card-info"><h3>${esc(w.titulo)}</h3>
      ${w.cliente ? `<p class="meta mono">${esc(w.cliente)}</p>` : ""}
      ${tags ? `<div class="tags">${tags}</div>` : ""}</span>`;
    btn.onclick = () => openPlayer(w);
    const v = btn.querySelector("video.prev") || (!capa && btn.querySelector("video"));
    if (v && !autoplay) {
      if (canHover) {
        btn.addEventListener("mouseenter", () => { btn.classList.add("playing"); v.play().catch(() => {}); });
        btn.addEventListener("mouseleave", () => { btn.classList.remove("playing"); v.pause(); });
      } else { btn.classList.add("playing"); autoIO.observe(btn); }
    }
    return btn;
  }
  function slot(label, n) {
    const d = document.createElement("div");
    d.className = "slot"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = `<span class="mono">CLIP ${String(n).padStart(2, "0")}</span><strong>${label}</strong>`;
    return d;
  }

  // destaque: showreel > trabalho marcado como destaque > "em breve"
  const feat = $("#reel-feature");
  const sr = P.showreel || {};
  const destaque = (sr.youtube || sr.mp4)
    ? { titulo: "Showreel " + new Date().getFullYear(), cliente: "Robherty Vinicios", youtube: sr.youtube, mp4: sr.mp4, formato: "horizontal" }
    : P.trabalhos.find(w => w.destaque);
  if (destaque) feat.appendChild(workCard(destaque, { autoplay: !reduceMotion }));
  else feat.innerHTML = `<div class="slot"><span class="mono">SHOWREEL · ${new Date().getFullYear()}</span><span class="slot-play">${PLAY}</span><strong>Showreel<br>em breve</strong></div>`;

  const resto = P.trabalhos.filter(w => w !== destaque);
  const vert = resto.filter(w => w.formato === "vertical");
  const hori = resto.filter(w => w.formato !== "vertical");
  const tv = $("#track-vertical"), th = $("#track-horizontal");
  vert.forEach(w => tv.appendChild(workCard(w)));
  hori.forEach(w => th.appendChild(workCard(w)));
  if (!vert.length) for (let i = 0; i < 5; i++) tv.appendChild(slot("Em breve", i + 1));
  if (!hori.length) for (let i = 0; i < 2; i++) th.appendChild(slot("Em breve", i + 1));

  /* ---------- canal ---------- */
  const grid = $("#channel-grid");
  P.canal.forEach(v => {
    const b = document.createElement("button");
    b.className = "yt reveal";
    b.innerHTML = `<span class="thumb"><img src="${localThumb(v.id)}" onerror="this.src='${ytThumb(v.id)}'" alt="" loading="lazy"><span class="badge">${esc(v.duracao)}</span></span><h3>${esc(v.titulo)}</h3>`;
    b.onclick = () => openPlayer({ youtube: v.id, titulo: v.titulo, formato: "horizontal" });
    grid.appendChild(b);
  });

  /* ---------- contato ---------- */
  const c = P.contato, cta = $("#contact-cta");
  const ico = {
    ig: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.8a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
    yt: '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2V5zm2 2v.4l8 5.2 8-5.2V7H4zm16 2.8-8 5.2-8-5.2V17h16V9.8z"/></svg>'
  };
  const add = (href, label, icon, cls) => cta.insertAdjacentHTML("beforeend",
    `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${icon}${esc(label)}</a>`);
  let primary = true;
  const cls = () => (primary ? ((primary = false), "btn-blue") : "btn-ghost");
  if (c.whatsapp) add(`https://wa.me/${c.whatsapp}?text=${encodeURIComponent("Oi Vini! Vi seu portfólio e quero falar sobre uma edição.")}`, "WhatsApp", ico.wa, cls());
  if (c.email) add(`mailto:${c.email}`, c.email, ico.mail, cls());
  if (c.instagram) add(c.instagram, c.instagramUser || "Instagram", ico.ig, cls());
  if (c.youtube) add(c.youtube, c.youtubeUser || "YouTube", ico.yt, cls());

  /* ---------- monitor do hero ---------- */
  const screen = $("#monitor-screen");
  const tc = $("#timecode"), fill = $("#scrub-fill"), ph = $("#playhead");
  const label = $("#monitor-label");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pool = [
    ...P.trabalhos.filter(w => w.formato !== "vertical" && (w.capa || w.youtube)).map(w => ({ src: w.capa || ytThumb(w.youtube), w })),
    ...P.canal.map(v => ({ src: localThumb(v.id), w: { youtube: v.id, titulo: v.titulo, formato: "horizontal" } }))
  ];
  let current = sr.youtube || sr.mp4 ? { youtube: sr.youtube, mp4: sr.mp4, titulo: "Showreel", formato: "horizontal" } : pool[0]?.w;

  if (sr.mp4) {
    screen.insertAdjacentHTML("afterbegin", `<video src="${esc(sr.mp4)}" muted loop autoplay playsinline></video>`);
    if (label) label.textContent = "SHOWREEL";
  } else {
    const imgs = pool.map((p, i) => {
      const im = new Image(); im.className = "slide" + (i === 0 ? " on" : ""); im.alt = ""; im.src = p.src;
      screen.insertBefore(im, screen.firstChild); return im;
    });
    let idx = 0;
    if (!reduce && imgs.length > 1) setInterval(() => {
      imgs[idx].classList.remove("on");
      idx = (idx + 1) % imgs.length;
      imgs[idx].classList.add("on");
      if (!(sr.youtube)) current = pool[idx].w;
    }, 3200);
  }
  $("#monitor-play").onclick = () => current && openPlayer(current);

  const FPS = 30, LOOP = 3200 * Math.max(pool.length, 1);
  const t0 = performance.now();
  const pad = n => String(n).padStart(2, "0");
  (function tick(now) {
    const ms = now - t0;
    const f = Math.floor(ms / (1000 / FPS));
    if (tc) tc.textContent = `${pad(Math.floor(f / (FPS * 3600)))}:${pad(Math.floor(f / (FPS * 60)) % 60)}:${pad(Math.floor(f / FPS) % 60)}:${pad(f % FPS)}`;
    const p = ((ms % LOOP) / LOOP) * 100;
    fill.style.width = p + "%"; ph.style.left = p + "%";
    if (!reduce) requestAnimationFrame(tick);
  })(t0);

  /* ---------- playhead da timeline segue o scroll ---------- */
  const tl = $("#timeline"), tlp = $("#tl-playhead");
  const moveTl = () => {
    const r = tl.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.7)));
    tlp.style.left = 18 + prog * (r.width - 38) + "px";
  };
  addEventListener("scroll", moveTl, { passive: true }); moveTl();

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (el.parentElement.classList.contains("channel-grid") || el.parentElement.classList.contains("service-list")) ? `${(i % 3) * 80}ms` : "";
    io.observe(el);
  });
})();
