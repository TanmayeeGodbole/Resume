const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 3D tilt on photos ----------
document.querySelectorAll(".portrait-wrap, .about img").forEach(el => {
  if (REDUCE) return;
  el.style.willChange = "transform";
  el.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transition = "transform .12s ease-out";
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`;
  });
  el.addEventListener("pointerleave", () => {
    el.style.transition = "transform .7s cubic-bezier(.2,.8,.2,1)";
    el.style.transform = "perspective(900px) rotateY(0) rotateX(0) scale(1)";
  });
});

// ---------- 3D data-point scene: noise -> structure as you scroll ----------
(function () {
  if (!window.THREE) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  const el = renderer.domElement; el.id = "scene"; el.setAttribute("aria-hidden", "true");
  document.body.prepend(el);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 11;
  const group = new THREE.Group(); scene.add(group);

  const N = 2600, rnd = (a, b) => a + Math.random() * (b - a);
  const S = [0, 1, 2, 3, 4].map(() => new Float32Array(N * 3));  // 0 noise, 1 bars, 2 sphere, 3 knot, 4 helix
  for (let i = 0; i < N; i++) {
    const o = i * 3;
    S[0].set([rnd(-8, 8), rnd(-5, 5), rnd(-5, 5)], o);
    const c = Math.floor(Math.random() * 12), r = Math.floor(Math.random() * 6), h = Math.sin(c * .7) + Math.cos(r * 1.1) + 2.4;
    S[1].set([(c - 5.5) * .9 + rnd(-.14, .14), rnd(0, h) - 2.6, (r - 2.5) * .9 + rnd(-.14, .14)], o);
    const k = (i + .5) / N, phi = Math.acos(1 - 2 * k), th = Math.PI * (1 + Math.sqrt(5)) * i;
    S[2].set([3.6 * Math.sin(phi) * Math.cos(th), 3.6 * Math.cos(phi), 3.6 * Math.sin(phi) * Math.sin(th)], o);
    const t = Math.random() * 6.2832, rr = Math.cos(3 * t) + 2;
    S[3].set([rr * Math.cos(2 * t) * 1.5 + rnd(-.2, .2), rr * Math.sin(2 * t) * 1.5 + rnd(-.2, .2), Math.sin(3 * t) * 1.5 + rnd(-.2, .2)], o);
    const u = Math.random(), a = u * 18.85 + (i % 2) * Math.PI;
    S[4].set([2.2 * Math.cos(a) + rnd(-.1, .1), (u - .5) * 9, 2.2 * Math.sin(a) + rnd(-.1, .1)], o);
  }
  const pos = new Float32Array(S[0]), col = new Float32Array(N * 3), spd = new Float32Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { spd[i] = rnd(.018, .07); const r = Math.random(); kind[i] = r < .06 ? 2 : r < .2 ? 1 : 0; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const dot = document.createElement("canvas"); dot.width = dot.height = 64;
  const g = dot.getContext("2d"); g.beginPath(); g.arc(32, 32, 30, 0, 6.283); g.fillStyle = "#fff"; g.fill();
  group.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: .06, vertexColors: true, map: new THREE.CanvasTexture(dot), alphaTest: .5, transparent: true, opacity: .8 })));

  function paint() {
    const s = getComputedStyle(document.documentElement), v = n => s.getPropertyValue(n).trim();
    const base = new THREE.Color(v("--fg")).lerp(new THREE.Color(v("--bg")), .45), pal = [base, new THREE.Color(v("--accent")), new THREE.Color(v("--gold"))];
    for (let i = 0; i < N; i++) { const c = pal[kind[i]]; col.set([c.r, c.g, c.b], i * 3); }
    geo.attributes.color.needsUpdate = true;
  }
  paint(); addEventListener("themechange", paint);

  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    renderer.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    group.scale.setScalar(innerWidth < 820 ? .65 : 1);
  }
  resize(); addEventListener("resize", resize);

  // which shape for which section
  const secs = [document.querySelector(".hero"), ...["about", "projects", "skills", "experience", "publications", "contact"].map(id => document.getElementById(id))];
  const shapeFor = [0, 2, 1, 3, 4, 1, 2]; let tgt = 0;
  function onScroll() {
    const mid = innerHeight * .5;
    secs.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) tgt = i; });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  let mx = 0, my = 0, spin = 0;
  addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

  (function frame() {
    const T = S[shapeFor[tgt]];
    for (let i = 0; i < N * 3; i++) pos[i] += (T[i] - pos[i]) * (REDUCE ? 1 : spd[(i / 3) | 0]);
    geo.attributes.position.needsUpdate = true;
    if (!REDUCE) spin += .0025;
    group.rotation.y += (spin + mx * .9 - group.rotation.y) * .06;
    group.rotation.x += (my * .5 + .15 - group.rotation.x) * .06;
    renderer.render(scene, cam);
    requestAnimationFrame(frame);
  })();
})();
