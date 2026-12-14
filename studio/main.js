/* MIDNIGHT GHOST STUDIO · night-shift motion system (vanilla JS, no libraries) */
(() => {
  const M = window.MG || {}, doc = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches && !/[?&]motion/.test(location.search);
  if (RM) doc.classList.add("rm");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  let vw = innerWidth, vh = innerHeight;
  const small = () => vw <= 640;

  /* ---- clock ---- */
  const clk = $("#clk"); const tick = () => { if (clk) { const d = new Date(); clk.textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); } };
  tick(); setInterval(tick, 15000);

  /* ---- grain: one 192px noise tile, jittered in whole pixels ---- */
  const grain = $(".grain");
  if (grain) {
    const c = document.createElement("canvas"); c.width = c.height = 192; const g = c.getContext("2d"), im = g.createImageData(192, 192);
    for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255 | 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0); grain.style.backgroundImage = `url(${c.toDataURL()})`;
  }

  /* ---- section helpers ---- */
  const prog = el => { const r = el.getBoundingClientRect(), span = r.height - vh; return span > 0 ? clamp(-r.top / span, 0, 1) : clamp((vh - r.top) / (vh + r.height), 0, 1); };
  const visible = el => { const r = el.getBoundingClientRect(); return r.bottom > -vh * .25 && r.top < vh * 1.25; };
  const playWhenSeen = v => { if (!v) return; new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !RM) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: "100px" }).observe(v); };

  /* ---- reveal on enter (once) ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$(".reveal, .lanes, .signs").forEach(el => io.observe(el));

  /* ---- header: solid after the hero starts moving, active exit ---- */
  const gantry = $(".gantry"), exits = $$(".exits a");
  const secIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) exits.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  ["work", "services", "process", "pricing", "start"].forEach(id => { const s = document.getElementById(id); if (s) secIO.observe(s); });

  /* ---- mobile exit sheet ---- */
  const pill = $(".exitpill"), sheet = $("#sheet");
  if (pill && sheet) {
    const set = o => { sheet.classList.toggle("open", o); pill.setAttribute("aria-expanded", o); };
    pill.onclick = () => set(!sheet.classList.contains("open"));
    sheet.addEventListener("click", e => { if (e.target.closest("a,.close")) set(false); });
    addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  }

  /* ---- film cuts between shots ---- */
  const cut = $(".cut"); const cuts = ["whip", "leak", "streak", "dip"]; let cutN = 0;
  const playCut = kind => { if (RM || !cut) return; cut.className = "cut"; void cut.offsetWidth; cut.className = "cut " + (kind || cuts[cutN++ % cuts.length]); };

  /* ---- hero: shutter, beats, push-in and long-exposure trails ---- */
  const hero = $(".hero"), herov = $("#herov"), trails = $("#trails"), tctx = trails && trails.getContext("2d");
  const blades = $$(".blade");
  const openShutter = () => {
    if (RM) { $(".shutter")?.remove(); hero.classList.add("ready"); return; }
    const t0 = performance.now(), D = 1700, maxR = Math.hypot(vw, vh) * .75;
    const step = now => {
      const t = clamp((now - t0) / D, 0, 1), e = 1 - Math.pow(1 - t, 3);
      blades.forEach(b => { b.style.setProperty("--r", (e * maxR).toFixed(1) + "px"); b.style.setProperty("--tw", (e * 38).toFixed(2) + "deg"); });
      if (t > .45) hero.classList.add("ready");
      if (t < 1) requestAnimationFrame(step); else $(".shutter")?.remove();
    };
    requestAnimationFrame(step);
  };
  if (herov) { herov.play().catch(() => {}); playWhenSeen(herov); }
  const poster = $(".hero .poster"); const go = () => setTimeout(openShutter, 250);
  if (poster && !poster.complete) { poster.onload = go; poster.onerror = go; setTimeout(() => { if (!hero.classList.contains("ready")) go(); }, 1800); } else go();
  let trailFade = .6;
  const drawTrails = push => {
    if (!tctx || !herov || herov.readyState < 2) return;
    tctx.globalCompositeOperation = "source-over"; tctx.fillStyle = `rgba(0,0,0,${(1 - trailFade).toFixed(3)})`; tctx.fillRect(0, 0, 480, 270);
    tctx.globalCompositeOperation = "lighten";
    const s = 1.06 + push * .22, w = 480 * s, h = 270 * s;
    tctx.drawImage(herov, (480 - w) / 2, (270 - h) * .58, w, h);
  };

  /* ---- the night film: 141 frames scrubbed by scroll ---- */
  const night = $("#night"), film = $("#film"), fctx = film && film.getContext("2d");
  const N = 141, frames = new Array(N); let loading = false, lastDrawn = -1, needDraw = true;
  const bank = () => (vw < 760 ? "/studio/film-m/" : "/studio/film/");
  const loadFrames = () => {
    if (loading) return; loading = true;
    const order = []; for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i);
    let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = "async";
      im.onload = () => { frames[i] = im; needDraw = true; next(); }; im.onerror = next; im.src = bank() + "f" + String(i + 1).padStart(3, "0") + ".webp"; };
    for (let c = 0; c < 6; c++) next();
  };
  if (night) new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) loadFrames(); }, { rootMargin: "150% 0px" }).observe(night);
  const near = i => { for (let d = 0; d < N; d++) { if (frames[i - d]) return i - d; if (frames[i + d]) return i + d; } return -1; };
  const sizeFilm = () => { if (!film) return; const r = Math.min(devicePixelRatio || 1, 1.5); film.width = Math.round(film.clientWidth * r); film.height = Math.round(film.clientHeight * r); needDraw = true; };
  const cover = (im, a) => { const W = film.width, H = film.height, s = Math.max(W / im.width, H / im.height), w = im.width * s, h = im.height * s; fctx.globalAlpha = a; fctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); };
  const shots = $$(".shot"); let shotOn = 0;
  const needle = $("#needle"), arc = $("#arc"), spd = $("#spd"), odo = $("#odo"), fbar = $(".filmbar");
  const drawFilm = (p, vel) => {
    if (!fctx) return;
    const f = (RM ? .55 : p) * (N - 1), i0 = Math.floor(f), a = f - i0, key = Math.round(f * 20);
    if (needDraw || key !== lastDrawn) {
      const b = near(i0); if (b >= 0) { cover(frames[b], 1); const c = i0 + 1; if (b === i0 && frames[c] && a > .02) cover(frames[c], a); fctx.globalAlpha = 1; lastDrawn = key; needDraw = false; }
    }
    if (RM) return;
    film.style.filter = vel > 300 ? `blur(${Math.min(2.7, (vel - 300) / 900).toFixed(2)}px)` : "none";
    const s = clamp(Math.floor(p * 5), 0, 4);
    if (s !== shotOn) { shots[shotOn].classList.remove("on"); shots[s].classList.add("on"); shotOn = s; playCut(); }
    const kmh = Math.round(clamp(vel / 40, 0, 80));
    if (needle) needle.style.transform = `rotate(${-90 + kmh / 80 * 180}deg)`;
    if (arc) arc.style.strokeDashoffset = (258 - 258 * kmh / 80).toFixed(1);
    if (spd) spd.textContent = kmh; if (odo) odo.textContent = (p * 12.4).toFixed(1).padStart(4, "0");
    if (fbar) fbar.style.setProperty("--p", p.toFixed(4));
  };

  /* ---- letterbox 2.39:1 on the film sections (landscape screens only) ---- */
  const lbs = $$(".lb"); let lbOn = null;
  const letterbox = on => { if (on === lbOn) return; lbOn = on; const h = on && vw > vh * 1.15 && !RM ? Math.min(Math.max(0, (vh - vw / 2.39) / 2), vh * .12) : 0; lbs.forEach(b => b.style.height = h + "px"); doc.style.setProperty("--lb", h + "px"); };

  /* ---- work: launches drive past the desk ---- */
  const work = $("#work"), pin = work && $(".pin", work), track = work && $(".track", work), cases = work ? $$(".case", work) : [], count = work && $(".count", work);
  let caseOn = -1;
  const driveWork = () => {
    if (!track || RM || small()) { cases.forEach(c => c.classList.add("on")); return; }
    const p = prog(pin), f = p * (cases.length - 1), i = Math.round(f);
    const cx = k => cases[k].offsetLeft + cases[k].offsetWidth / 2, i0 = Math.floor(f), i1 = Math.min(cases.length - 1, i0 + 1);
    const x = lerp(cx(i0), cx(i1), f - i0) - vw / 2;
    track.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
    if (i !== caseOn) { cases.forEach((c, k) => c.classList.toggle("on", k === i)); caseOn = i; if (count) count.textContent = String(i + 1).padStart(2, "0") + " / " + String(cases.length).padStart(2, "0"); }
  };
  const sw = work && $(".switch", work);
  if (sw) sw.onclick = () => { const on = sw.getAttribute("aria-pressed") !== "true"; sw.setAttribute("aria-pressed", on);
    cases.forEach(c => { c.classList.toggle("flipped", on); $(".front", c).setAttribute("aria-hidden", on); $(".back", c).setAttribute("aria-hidden", !on); }); };

  /* ---- services: lamp follows the cursor; editor tabs type out ---- */
  const svc = $("#services");
  if (svc) svc.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const r = svc.getBoundingClientRect(); svc.style.setProperty("--lx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%"); svc.style.setProperty("--ly", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%"); });
  const tabs = $$(".tab"), panels = $$(".panel"); let typeTimer = 0, svcSeen = false;
  const typeOut = panel => {
    clearInterval(typeTimer); const lines = $$(".ln", panel); $$(".caret", panel).forEach(c => c.remove());
    if (RM) { lines.forEach(l => l.classList.add("typed")); return; }
    lines.forEach(l => l.classList.remove("typed")); let k = 0; const caret = document.createElement("span"); caret.className = "caret";
    typeTimer = setInterval(() => { if (k >= lines.length) { clearInterval(typeTimer); return; } lines[k].classList.add("typed"); lines[k].appendChild(caret); k++; }, 85);
  };
  const showTab = (i, focus) => { tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; }); if (focus) tabs[i].focus(); typeOut(panels[i]); };
  tabs.forEach((t, i) => { t.onclick = () => showTab(i); t.onkeydown = e => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); showTab((i + d + tabs.length) % tabs.length, true); } }; });
  if (svc) new IntersectionObserver(es => { if (es[0].isIntersecting && !svcSeen) { svcSeen = true; typeOut(panels[0]); } }, { threshold: .25 }).observe(svc);
  if (!("IntersectionObserver" in window)) panels.forEach(p => $$(".ln", p).forEach(l => l.classList.add("typed")));

  /* ---- process: iris opens, cards are dealt then flip ---- */
  const proc = $("#process"), pcards = $$(".pcard");
  if (proc) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect();
    pcards.forEach((c, i) => setTimeout(() => c.classList.add("dealt"), RM ? 0 : i * 140));
    pcards.forEach((c, i) => setTimeout(() => c.classList.add("flipped"), RM ? 0 : 1500 + i * 650)); }, { threshold: .3 }).observe(proc);
  pcards.forEach(c => c.addEventListener("click", () => c.classList.toggle("flipped")));

  /* ---- pricing: highway speeds up with scroll; estimator picks the lane ---- */
  const roadv = $("#roadv"); playWhenSeen(roadv); playWhenSeen($("#startv")); playWhenSeen($("#dawnv"));
  const pages = $("#pages"), pagesv = $("#pagesv"), estr = $("#estr"), estb = $("#estb"), tl = $(".taillight"), lanes = $$(".lane");
  let estLane = 1;
  const estimate = () => {
    if (!pages) return; const n = +pages.value, add = $$('input[name=add]:checked').map(x => x.value);
    pagesv.textContent = n;
    estLane = add.some(a => ["shop", "ai", "dash"].includes(a)) || n > 12 ? 2 : (n > 1 || add.includes("book") || add.includes("lang")) ? 1 : 0;
    estr.textContent = `${M.names[estLane]} · ${M.from_.toLowerCase()} ${M.lanes[estLane]}`;
    estb.textContent = add.includes("brand") ? M.brand + "." : "";
    if (tl) tl.style.setProperty("--tl", ["8%", "50%", "92%"][estLane]);
    lanes.forEach((l, k) => l.classList.toggle("pick", k === estLane));
  };
  if (pages) { pages.oninput = estimate; $$('input[name=add]').forEach(x => x.onchange = estimate); estimate(); lanes.forEach(l => l.classList.remove("pick")); }

  /* ---- start: the terminal writes a live brief ---- */
  const form = $("#bform"), stamp = $("#stamp"), bno = $("#bno"), sent = $("#sent");
  if (bno) { let n = sessionStorage.getItem("mg_bno"); if (!n) { n = String(1000 + Math.floor(Math.random() * 9000)); sessionStorage.setItem("mg_bno", n); } bno.textContent = "#" + n; }
  const needR = $$('input[name=need]'), budR = $$('input[name=budget]');
  const pick = (list, v) => { const r = list.find(x => x.value === v); if (r) { r.checked = true; paint(); } };
  const valid = () => { const f = form.elements; return f.name.value.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) && f.message.value.trim().length > 9; };
  const paint = () => {
    if (!form) return; const f = form.elements;
    const vals = { name: f.name.value.trim(), email: f.email.value.trim(), need: (needR.find(x => x.checked) || {}).value || "", budget: (budR.find(x => x.checked) || {}).value || "", message: f.message.value.trim() };
    $$(".paper dd").forEach(dd => { const v = vals[dd.dataset.k]; dd.textContent = v || "—"; dd.classList.toggle("empty", !v); });
    if (stamp && !stamp.dataset.sent) { const ok = valid(); stamp.textContent = M.stamp[ok ? 1 : 0]; stamp.classList.toggle("ok", ok); }
  };
  if (form) {
    form.addEventListener("input", paint); form.addEventListener("change", paint);
    $$("[data-need]").forEach(b => b.addEventListener("click", () => pick(needR, M.needs[[0, 1, 2, 3, 4][+b.dataset.need]] )));
    $$(".lane .btn").forEach(b => b.addEventListener("click", () => { pick(needR, M.needs[[0, 0, 2][+b.dataset.lane]]); pick(budR, M.budgets[[0, 1, 2][+b.dataset.lane]]); }));
    const es = $("#estsend");
    if (es) es.addEventListener("click", () => {
      pick(needR, M.needs[$$('input[name=add]:checked').some(x => x.value === "ai") ? 2 : [0, 0, 1][estLane]]); pick(budR, M.budgets[[0, 1, 2][estLane]]);
      const add = $$('input[name=add]:checked').map(x => M.addons[x.value]); const msg = form.elements.message;
      if (!msg.value.trim()) { msg.value = `${M.names[estLane]} · ${M.pagesL}: ${pages.value}${add.length ? " · " + add.join(", ") : ""}\n`; paint(); }
    });
    const err = (id, m) => { const e = $("#e-" + id); if (e) e.textContent = m || ""; };
    /* the brief folds into a letter and leaves on a light trail */
    const paperEl = $(".paper");
    const reveal = () => { form.hidden = true; sent.hidden = false; sent.classList.remove("in"); void sent.offsetWidth; sent.classList.add("in"); sent.focus({ preventScroll: true }); const y = sent.getBoundingClientRect().top; if (y < 80 || y > innerHeight * .7) scrollTo({ top: scrollY + y - innerHeight * .25, behavior: RM ? "auto" : "smooth" }); };
    const dispatch = () => {
      if (RM || !paperEl || !paperEl.offsetParent) { reveal(); return; }
      stamp.classList.remove("slam"); void stamp.offsetWidth; stamp.classList.add("slam");
      setTimeout(() => {
        const r = paperEl.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const tr = document.createElement("i"); tr.className = "trail";
        const dx = innerWidth + 200 - cx, dy = -cy - 200, len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
        tr.style.cssText = `left:${cx}px;top:${cy}px;width:${len}px;transform:rotate(${ang}rad) scaleX(0)`;
        document.body.appendChild(tr);
        paperEl.classList.add("fly");
        tr.animate([{ transform: `rotate(${ang}rad) scaleX(0)`, opacity: 1 }, { transform: `rotate(${ang}rad) scaleX(1)`, opacity: 1, offset: .55 }, { transform: `rotate(${ang}rad) scaleX(1) translateX(${len}px)`, opacity: 0 }],
          { duration: 1300, delay: 380, easing: "cubic-bezier(.6,0,.2,1)" }).onfinish = () => tr.remove();
        setTimeout(reveal, 700);
        setTimeout(() => { paperEl.classList.remove("fly"); paperEl.classList.add("back"); setTimeout(() => paperEl.classList.remove("back"), 1000); }, 1800);
      }, 520);
    };
    form.addEventListener("submit", async e => {
      e.preventDefault(); const f = form.elements; let bad = null;
      err("name"); err("email"); err("msg"); err("send");
      if (f.name.value.trim().length < 2) { err("name", M.err.name); bad = bad || f.name; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) { err("email", M.err.email); bad = bad || f.email; }
      if (f.message.value.trim().length < 10) { err("msg", M.err.msg); bad = bad || f.message; }
      if (bad) { bad.focus(); return; }
      const btn = $("button[type=submit]", form); btn.disabled = true; btn.firstChild.textContent = M.sending + " ";
      try {
        const data = Object.fromEntries(new FormData(form)); data.lang = M.lang; data.page = location.pathname;
        const post = async (url, body) => {
          const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
          const j = await r.json().catch(() => ({}));
          if (!r.ok || j.success === false) throw new Error(j.message || r.status);
        };
        try { await post("https://mg-mail.midnightghost.workers.dev/", data); }
        catch (x1) { // backup courier
          const b = { ...data, subject: `${data.subject} · ${data.need || "?"} · ${data.budget || "?"}` };
          await post(form.action, b);
        }
        $("#sentp").textContent = M.sent.replace("{name}", f.name.value.trim()).replace("{email}", f.email.value.trim());
        stamp.dataset.sent = 1; stamp.textContent = M.stamp[2]; stamp.classList.add("ok");
        dispatch();
      } catch (x) { err("send", M.err.send); }
      btn.disabled = false; btn.firstChild.textContent = M.send + " ";
    });
    $("#again").onclick = () => { form.reset(); delete stamp.dataset.sent; paint(); sent.hidden = true; form.hidden = false; form.elements.name.focus(); };
  }
  let dipped = false;
  const startSec = $("#start");
  if (startSec) new IntersectionObserver(es => { if (es[0].isIntersecting && !dipped) { dipped = true; playCut("dip"); } }, { threshold: .2 }).observe(startSec);

  /* ---- one loop for everything scroll-driven ---- */
  const exitF = $("#exit"), pricing = $("#pricing");
  let lastY = scrollY, lastT = performance.now(), vel = 0;
  const loop = now => {
    const y = scrollY, dt = Math.max(1, now - lastT), v = Math.abs(y - lastY) / dt * 1000;
    vel = lerp(vel, v, .18); lastY = y; lastT = now;
    if (gantry) gantry.classList.toggle("solid", y > 60);
    // hero
    if (hero && visible(hero)) {
      const p = clamp(y / Math.max(1, hero.offsetHeight), 0, 1);
      hero.style.setProperty("--push", p.toFixed(4));
      trailFade = clamp(.6 + vel / 2500, .6, .96);
      if (!RM) { hero.style.setProperty("--trail", clamp(p * 1.8 + vel / 3000, 0, .9).toFixed(3)); drawTrails(p); }
    }
    // film
    let lb = false;
    if (night && visible(night)) { drawFilm(prog(night), vel); const r = night.getBoundingClientRect(); lb = r.top < vh * .5 && r.bottom > vh * .5; }
    letterbox(lb);
    if (work && visible(work)) driveWork();
    // process iris
    if (proc && !RM && visible(proc)) { const r = proc.getBoundingClientRect(); const t = clamp((vh - r.top) / (vh * .85), 0, 1); proc.style.setProperty("--iris", (8 + t * t * 140).toFixed(1) + "%"); }
    // pricing speed ramp
    if (roadv && !RM && pricing && visible(pricing)) { const rate = clamp(1 + vel / 1200, 1, 3); if (Math.abs(roadv.playbackRate - rate) > .05) roadv.playbackRate = rate; pricing.style.setProperty("--vb", Math.min(2.7, vel / 1500).toFixed(2) + "px"); }
    // dawn
    if (exitF && visible(exitF)) { const r = exitF.getBoundingClientRect(); const d = clamp((vh - r.top) / (vh + r.height * .4), 0, 1); exitF.style.setProperty("--dawn", (d * .85).toFixed(3)); doc.classList.toggle("dawn", d > .55); }
    // grain jitter, 12 fps
    if (grain && !RM && (now / 83 | 0) !== loop.g) { loop.g = now / 83 | 0; grain.style.transform = `translate(${(Math.random() * 192 | 0) - 96}px,${(Math.random() * 192 | 0) - 96}px)`; }
    requestAnimationFrame(loop);
  };
  const resize = () => { vw = innerWidth; vh = innerHeight; sizeFilm(); lbOn = null; caseOn = -1; if (small() && track) track.style.transform = ""; };
  addEventListener("resize", resize); resize();
  if (RM && night) loadFrames();

  /* ---- Drop 01: filters, views, lights off, lightbox ---- */
  const drop = $("#drop");
  if (drop) {
    const cards = $$(".pc", drop), D = "/studio/drop/";
    const views = c => c.dataset.views.split("|").map(x => { const [img, lab] = x.split("~"); return { img, lab }; });
    const setView = (c, k) => {
      const v = views(c)[k], im = $("img", c);
      im.src = D + v.img + "-s.webp"; im.srcset = `${D}${v.img}-s.webp 320w, ${D}${v.img}-m.webp 640w`;
      im.alt = $("b", c).textContent + " · " + v.lab; $(".vl", c).textContent = v.lab; c.dataset.k = k;
      $$(".vd", c).forEach((d, i) => d.setAttribute("aria-pressed", i === k));
    };
    cards.forEach(c => $$(".vd", c).forEach((d, i) => d.addEventListener("click", () => setView(c, i))));
    // filters
    $$(".chipf", drop).forEach(b => b.addEventListener("click", () => {
      $$(".chipf", drop).forEach(x => x.setAttribute("aria-pressed", x === b));
      const f = b.dataset.f; cards.forEach(c => c.hidden = f !== "all" && c.dataset.cat !== f);
      $(".look", drop).hidden = !(f === "all" || f === "apparel"); $(".looklab", drop).hidden = $(".look", drop).hidden;
    }));
    // lights off: the glowing pieces switch to their night view, everything else sinks into the dark
    const lights = $(".lights", drop);
    lights.addEventListener("click", () => {
      const off = lights.getAttribute("aria-pressed") !== "true"; lights.setAttribute("aria-pressed", off); drop.classList.toggle("off", off);
      cards.filter(c => c.dataset.cat === "glow").forEach(c => setView(c, off ? 1 : 0));
    });
    // lightbox over every product view and lookbook photo
    const lb = $("#lbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
    const looks = $$(".lk img", drop).map(i => ({ src: i.srcset.split(", ")[1].split(" ")[0], cap: $(".looklab", drop).textContent }));
    let list = [], at = 0;
    const show = () => { const it = list[at]; lbImg.src = it.src; lbImg.alt = it.cap; lbCap.textContent = `${it.cap}  ·  ${at + 1} / ${list.length}`; };
    const open = (l, i) => { list = l; at = i; show(); lb.showModal(); };
    const step = d => { at = (at + d + list.length) % list.length; show(); };
    $$("[data-lb]", drop).forEach(b => b.addEventListener("click", () => {
      const [kind, i] = b.dataset.lb.split(":");
      if (kind === "look") return open(looks, +i);
      const c = b.closest(".pc"), name = $("b", c).textContent;
      open(views(c).map(v => ({ src: D + v.img + "-m.webp", cap: name + " · " + v.lab })), +(c.dataset.k || 0));
    }));
    $(".lbx", lb).onclick = () => lb.close(); $(".lbp", lb).onclick = () => step(-1); $(".lbn", lb).onclick = () => step(1);
    lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
    let sx = null; lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); sx = null; });
  }
  requestAnimationFrame(loop);
})();
