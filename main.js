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
  closeBtn.className = "player-close"; closeBtn.setAttribute("aria-label", "Close"); closeBtn.textContent = "✕";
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
    btn.setAttribute("aria-label", `Watch: ${w.titulo || "video"}`);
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
    ? { titulo: "Showreel " + new Date().getFullYear(), cliente: "Ronas", youtube: sr.youtube, mp4: sr.mp4, formato: "horizontal" }
    : P.trabalhos.find(w => w.destaque);
  if (destaque) feat.appendChild(workCard(destaque, { autoplay: !reduceMotion }));
  else feat.innerHTML = `<div class="slot"><span class="mono">SHOWREEL · ${new Date().getFullYear()}</span><span class="slot-play">${PLAY}</span><strong>Showreel<br>Coming soon</strong></div>`;

  const shorts = P.trabalhos.filter(w => w !== destaque && w.formato === "vertical").slice(0, 3);
  const tv = $("#track-vertical");
  shorts.forEach(w => tv.appendChild(workCard(w)));
  if (!shorts.length) for (let i = 0; i < 3; i++) tv.appendChild(slot("Coming soon", i + 1));


  /* ---------- contact links ---------- */
  const c = P.contato, cta = $("#contact-cta");
  const ico = {
    ig: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.8a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
    discord: '<svg viewBox="0 0 24 24"><path d="M19.7 5.2A18.4 18.4 0 0 0 15.2 3.8l-.6 1.2a16.8 16.8 0 0 0-5.2 0l-.6-1.2a18.4 18.4 0 0 0-4.5 1.4C1.5 9.4.7 13.5 1.1 17.6a18.2 18.2 0 0 0 5.5 2.8l1.2-2a11.8 11.8 0 0 1-1.9-.9l.5-.4a13.1 13.1 0 0 0 11.2 0l.5.4a11.8 11.8 0 0 1-1.9.9l1.2 2a18.2 18.2 0 0 0 5.5-2.8c.5-4.8-.8-8.8-3.2-12.4ZM8.7 14.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2V5zm2 2v.4l8 5.2 8-5.2V7H4zm16 2.8-8 5.2-8-5.2V17h16V9.8z"/></svg>'
  };
  const add = (href, label, icon, cls) => cta.insertAdjacentHTML("beforeend",
    `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${icon}${esc(label)}</a>`);
  if (c.email) add(`mailto:${c.email}`, c.email, ico.mail, "btn-blue");
  if (c.instagram) add(c.instagram, c.instagramUser || "Instagram", ico.ig, "btn-ghost");
  if (c.discord) add(c.discord, c.discordUser || "Discord", ico.discord, "btn-ghost");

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
