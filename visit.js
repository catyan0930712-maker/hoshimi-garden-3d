// Each bookmark contains a perspective eye, a pivot, vertical FOV and cutaway mode.
const views = [
  ["全景", [-12, 25, 41], [0, 1.64, 0], 36, 0],
  ["底座剖面", [2, 1.93, 31], [0, -0.94, 11.45], 32, 0],
  ["鸟居与参道", [6.2, 4.21, 19.4], [7.32, 2.79, 6.7], 39, 0],
  ["手水舍", [4.6, 5.72, -1.3], [2.45, 4.12, -5.54], 39, 0],
  ["社殿", [7.12, 5.14, -1.51], [7.33, 5.01, -7.71], 55, 0],
  ["稻荷小祠", [10.91, 4.02, -3.81], [10.84, 3.77, -7.53], 39, 0],
  ["御神木与红毡长凳", [1.4, 5.41, 10.6], [-1, 5.92, -4.5], 51, 0],
  ["溪桥与枯山水", [1.2, 9.3, 12], [-2.3, 0.46, 3.58], 39, 0],
  ["庭门与盆景架", [-6.21, 4.01, 16.4], [-8.07, 1.36, 8.49], 39, 0],
  ["甜点水池", [3.9, 9.72, 18.3], [0.12, -0.24, 9.18], 37, 0],
  ["檐廊与花摊", [-8.42, 3.14, 1.87], [-10.13, 2.13, -0.72], 41, 0],
  ["画室全貌", [-3.93, 9.11, 2.51], [-7.87, 2.02, -4.5], 41, 1],
  ["观星球", [-6.41, 3.16, -1.65], [-7.5, 2.84, -4.95], 41, 2],
  ["画架与茶席", [-7.53, 3.28, -0.48], [-9.04, 2.05, -2.94], 45, 2],
  ["观星书桌", [-5.94, 3.04, -4.28], [-6.01, 2.25, -6.53], 49, 2],
  ["从拉门望向水池", [-8.34, 2.85, -2.19], [0.1, 1.82, 9.55], 54, 3],
  ["天窗与瓦当", [-5.9, 13.2, -7.4], [-7.5, 5.49, -5.04], 44, 0],
  ["盆景与菊花", [-6.14, 2.39, 5.66], [-7.46, 0.86, 1.12], 43, 0],
  ["红伞下的茶点", [0.34, 1.83, 1.55], [-1.26, 1.24, -2.79], 40, 0],
  ["池边看锦鲤", [-1.17, 1.84, 12.68], [-1.68, -0.03, 10.13], 46, 0],
  ["切下的一角", [4.64, 5.47, 11.37], [3.01, 0.12, 8.33], 42, 0],
  ["小祠与瓷狐", [10.85, 3.94, -8.37], [10.81, 3.67, -9.97], 45, 0],
];
const opening = views[0][1],
  center = views[0][2];
const shots = [
  [0, opening, [-5, 19, 29], center, [0, 2.12, 0], 36, 0],
  [7, [7.34, 2.14, 12.8], [7.32, 4.63, -2.01], [7.33, 3.31, -2], [7.33, 5.12, -8.3], 49, 0],
  [15, [4.14, 5.05, -1.74], [1.12, 4.59, -2.33], [3, 4.15, -5.71], [2.31, 4.03, -5.77], 42, 0],
  [19, [10.86, 4.08, -2.61], [10.86, 3.77, -4.63], [10.85, 3.68, -7.56], [10.85, 3.54, -7.36], 39, 0],
  [23, [3.2, 4.7, 7.29], [-2.03, 5.92, 10.44], [0.45, 0.64, 2.51], [-5.21, 0.57, 5.72], 51, 0],
  [29, [3.79, 9.8, 17.44], [-0.91, 2.48, 13.58], [0.26, 0.1, 9.28], [-0.83, -0.08, 10.31], 40, 0],
  [35, [3.64, 1.65, 16.1], [-1.51, -0.29, 16.1], [1.43, -0.57, 11.72], [-1.6, -0.91, 11.82], 34, 0],
  [40, [-6.19, 3.23, 3.12], [-9.21, 3.08, 1.62], [-8.57, 2.56, -0.91], [-10.26, 2.39, -0.86], 42, 0],
  [46, [-4.41, 10.52, 2.8], [-5.98, 6.82, -0.89], [-7.94, 2.04, -4.57], [-7.86, 2.19, -4.66], 46, 1],
  [52, [-8.68, 2.69, -0.63], [-8.48, 2.66, -2.13], [-9.59, 2.1, -3.16], [-7.52, 2.82, -4.94], 49, 2],
  [57, [-8.34, 3.2, -1.7], [-6.42, 2.72, -2.24], [-7.5, 2.9, -4.95], [-7.5, 2.94, -4.95], 40, 2],
  [64, [-7.69, 2.46, -1.37], [-6.49, 2.14, -1.54], [-7.26, 1.76, -2.77], [-6.36, 1.75, -2.72], 38, 2],
  [69, [-8.62, 2.74, -2.64], [-8.08, 2.79, -1.04], [0.04, 1.84, 9.42], [0.36, 1.68, 9.35], 54, 3],
  [74, null, null, center, center, 37, 0],
  [85, [-21, 28, 34], [-15, 29, 41], center, center, 36, 0],
];
let exporting = false,
  playing = false,
  paused = false,
  rate = 60,
  nowTime = 0,
  playT = 0,
  selected = 0,
  transition = null,
  lastRAF = performance.now(),
  lastState = null,
  previousPlay = null;
const nav = document.querySelector("nav"),
  menu = document.querySelector("#menu"),
  place = document.querySelector("#place"),
  canvas = renderer.domElement;
function state(i) {
  let [, eye, target, fov, cut] = views[i];
  return { e: V(...eye), p: V(...target), f: fov, cut };
}
let pose = state(0);
function showPose(a) {
  let wide = max(1, 1.53 / camera.aspect);
  camera.position.copy(a.e);
  camera.fov = (360 / pi) * Math.atan(Math.tan((a.f * pi) / 360) * wide);
  camera.lookAt(a.p);
  roofPart.visible = a.cut !== 1;
  frontPart.visible = a.cut !== 1;
  sidePart.visible = a.cut !== 1;
  backPart.visible = true;
  lastState = { e: camera.position.clone(), p: a.p.clone(), f: a.f, cut: a.cut };
}
function interpolate(a, b, u) {
  return {
    e: a.e.clone().lerp(b.e, u),
    p: a.p.clone().lerp(b.p, u),
    f: lerp(a.f, b.f, u),
    cut: u < 0.5 ? a.cut : b.cut,
  };
}
function framePose(t) {
  let j = shots.findLastIndex((s) => s[0] <= t),
    [start, e, b, p, q, f, cut] = shots[j],
    u = clamp((t - start) / ((shots[j + 1]?.[0] || 90) - start));
  if (j === 14) u = 1 - (1 - u) ** 2;
  if (!e) {
    let a = 1.83 + u * pi * 1.13;
    return { e: V(44 * sin(a), 26, 44 * cos(a)), p: V(...p), f, cut };
  }
  return { e: V(...e).lerp(V(...b), u), p: V(...p).lerp(V(...q), u), f, cut };
}
function closeMenu() {
  menu.hidden = true;
  place.setAttribute("aria-expanded", "false");
}
function selectView(i, instant = false) {
  if (exporting) return;
  playing = false;
  nav.hidden = false;
  selected = mod(i, views.length);
  let to = state(selected),
    from = lastState || pose;
  transition = instant
    ? null
    : { a: from, start: performance.now(), duration: clamp(560 + from.e.distanceTo(to.e) * 23, 670, 1850) };
  pose = to;
  place.textContent = views[selected][0];
  [...menu.children].forEach((b, j) => b.setAttribute("aria-current", String(j === selected)));
  closeMenu();
}
views.forEach(([title], i) => {
  let b = document.createElement("button");
  b.textContent = title;
  b.onclick = () => selectView(i);
  menu.append(b);
});
place.onclick = () => {
  menu.hidden = !menu.hidden;
  place.setAttribute("aria-expanded", String(!menu.hidden));
};
document.querySelector("#prev").onclick = () => selectView(selected - 1);
document.querySelector("#next").onclick = () => selectView(selected + 1);
selectView(0, true);
function protectEye(i, a) {
  const e = a.e;
  if (i === 1) {
    e.z = max(e.z, 12.25);
    e.y = max(-2.32, e.y);
    return;
  }
  if (i >= 12 && i <= 15) {
    e.x = clamp(e.x, -10.97, -5.18);
    e.y = clamp(e.y, 1.98, 4.41);
    e.z = clamp(e.z, -7.85, -0.32);
    if (i === 12) {
      e.z = max(e.z, -3.68);
      e.y = max(2.06, e.y);
    }
    if (i === 13) {
      e.z = max(e.z, -2.06);
      e.y = max(2.21, e.y);
    }
    if (i === 14) {
      e.x = clamp(e.x, -6.56, -5.28);
      e.z = clamp(e.z, -5.78, -3.33);
      e.y = clamp(e.y, 2.39, 4.15);
    }
    if (i === 15) {
      e.x = clamp(e.x, -9.47, -6.78);
      e.y = clamp(e.y, 2.14, 3.74);
      e.z = clamp(e.z, -3.24, -0.89);
    }
    return;
  }
  let floor = e.z < -4.14 && e.x > -2.76 ? 3.25 : 0.28;
  if (Math.abs(e.x - axis) < 1.86 && e.z < 2.47)
    floor = max(floor, clamp((2.47 - e.z) * 0.46, 0.15, 3) + 0.35);
  if (i === 0) floor = max(floor, 5);
  if (i === 11) floor = max(floor, 5.52);
  if (i === 16) floor = max(floor, 6.88);
  if (i === 10) {
    e.z = max(e.z, 0.04);
    floor = max(floor, 1.91);
  }
  if (i === 21) {
    e.z = clamp(e.z, -9.04, -7.75);
    e.x = clamp(e.x, 10.5, 11.21);
    e.y = min(e.y, 4.34);
  }
  if (i === 5) {
    e.x = clamp(e.x, 10.37, 11.34);
    e.z = max(e.z, -5.38);
  }
  if (i === 4) e.z = max(e.z, -5.24);
  if (i === 3) e.z = max(e.z, -4.25);
  if (i === 8) e.z = max(e.z, 11.77);
  if (i === 2 && e.y < 6.1) e.z = max(e.z, 9.81);
  if (i === 9 || i === 20) floor = max(floor, 0.85);
  e.y = max(e.y, floor);
}
let drag = null;
function beginOrbit() {
  if (transition) {
    pose = lastState;
    transition = null;
  }
  closeMenu();
}
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (exporting || playing) return;
  beginOrbit();
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, e.button !== 0 || e.shiftKey];
};
canvas.onlostpointercapture = () => (drag = null);
canvas.onpointerup = () => (drag = null);
function orbit(dx, dy, zoom, pan) {
  let a = state(selected),
    base = a.e.clone().sub(a.p),
    b = new T.Spherical().setFromVector3(base),
    s = new T.Spherical().setFromVector3(pose.e.clone().sub(pose.p)),
    inside = selected >= 12 && selected <= 15,
    limit = selected === 0 ? Infinity : inside ? 0.58 : selected === 11 ? 1.16 : 1.14;
  if (pan) {
    let v = V(-dx, dy, 0)
      .applyQuaternion(camera.quaternion)
      .multiplyScalar(s.radius * 0.00086);
    pose.p
      .add(v)
      .sub(a.p)
      .clampLength(0, b.radius * (inside ? 0.11 : 0.25))
      .add(a.p);
  } else {
    s.theta = clamp(s.theta - dx * 0.006, b.theta - limit, b.theta + limit);
    s.phi = clamp(
      s.phi - dy * 0.006,
      max(0.08, b.phi - (inside ? 0.28 : 1.1)),
      min(selected === 1 ? 1.68 : 1.55, b.phi + (inside ? 0.23 : 0.85)),
    );
    s.radius = clamp(
      s.radius * zoom,
      b.radius * (selected === 15 ? 0.89 : inside ? 0.5 : 0.26),
      b.radius * (inside ? 1.17 : 2.5),
    );
  }
  pose.e.setFromSpherical(s).add(pose.p);
  protectEye(selected, pose);
}
canvas.onpointermove = (e) => {
  if (!drag || playing || exporting) return;
  orbit(e.clientX - drag[0], e.clientY - drag[1], 1, drag[2]);
  drag[0] = e.clientX;
  drag[1] = e.clientY;
};
canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (!playing && !exporting) {
      beginOrbit();
      orbit(0, 0, exp(clamp(e.deltaY, -230, 230) * 0.0013), false);
    }
  },
  { passive: false },
);
function playTour() {
  playing = !playing;
  playT = 0;
  paused = false;
  nav.hidden = playing;
  transition = null;
  closeMenu();
  resetReactions();
}
addEventListener("keydown", (e) => {
  if (exporting) return;
  if (e.code === "Escape") {
    if (playing) playTour();
    closeMenu();
  }
  if (e.code === "Space" && !e.repeat) {
    e.preventDefault();
    playTour();
  }
  if (e.code === "KeyP") paused = !paused;
  if (e.key === "ArrowRight") selectView(selected + 1);
  if (e.key === "ArrowLeft") selectView(selected - 1);
  if (e.key === "Home") selectView(0);
});
let inRange = {};
function resetReactions() {
  for (let k in nearEvents) nearEvents[k] = -99;
  inRange = {};
}
function react(t) {
  let catPos = cat.position.clone().add(studio.position);
  for (let [k, p, r] of [
    ["cat", catPos, 2.54],
    ["fox", V(10.86, 3.62, -6.4), 4.31],
    ["fish", V(0, 0.1, 9.3), 5.94],
    ...perches.map((p) => ["bird", V(...p), 3.3]),
  ]) {
    let id = k + (k === "bird" ? p.toArray().join(",") : ""),
      d = camera.position.distanceTo(p);
    if (d < r && !inRange[id]) {
      nearEvents[k] = t;
      inRange[id] = true;
    }
    if (d > r + 0.62) inRange[id] = false;
  }
}
function renderTour(t) {
  sizeScene();
  showPose(framePose(t));
  draw(t);
}
function loop(ms) {
  requestAnimationFrame(loop);
  let dt = clamp((ms - lastRAF) * 0.001, 0, 0.15);
  lastRAF = ms;
  if (exporting) return;
  if (!paused) {
    nowTime += dt;
    playT += dt;
  }
  if (playing) {
    renderTour(min(89.999, playT));
    if (playT >= 90) playTour();
    return;
  }
  sizeScene();
  let a = pose;
  if (transition) {
    let u = clamp((ms - transition.start) / transition.duration),
      v = smooth(u);
    a = interpolate(transition.a, pose, v);
    let distance = transition.a.e.distanceTo(pose.e);
    a.e.y += sin(pi * v) * min(13, max(0, distance - 3) * 0.61);
    if (a.e.x < -3.1 && a.e.z < 1.1 && a.e.z > -9 && a.e.y > 4.36 && v > 0.07 && v < 0.93) a.cut = 1;
    if (u >= 1) transition = null;
  }
  showPose(a);
  react(nowTime);
  windBell(nowTime);
  draw(nowTime);
}
window.videoExport = {
  runs: ["tour"],
  async begin(run, { fps = 60 } = {}) {
    if (run !== "tour" || ![3, 60].includes(fps)) throw Error("tour supports 3 or 60 fps");
    if (!exporting) previousPlay = { playing, paused, playT };
    exporting = true;
    rate = fps;
    nav.hidden = true;
    closeMenu();
    drag = null;
    resetReactions();
    cycle = 0;
    renderTour(0);
    return { frames: 90 * rate };
  },
  async frame(i) {
    if (!exporting || !Number.isInteger(i) || i < 0 || i >= 90 * rate) throw RangeError("Invalid tour frame");
    renderTour(i / rate);
  },
  end() {
    if (!exporting) return;
    exporting = false;
    ({ playing, paused, playT } = previousPlay);
    nav.hidden = playing;
    transition = null;
    resetReactions();
    sizeScene();
    if (playing) renderTour(playT);
    else {
      showPose(pose);
      draw(nowTime);
    }
  },
};
requestAnimationFrame(loop);

// A user gesture unlocks the glass bell. Its sound follows the gust near the eaves.
let sound = null,
  lastBell = -1;
function wakeSound() {
  if (!window.AudioContext) return;
  sound ??= new AudioContext();
  if (sound.state === "suspended") sound.resume().catch(() => {});
}
addEventListener("pointerdown", wakeSound, { once: true });
addEventListener("keydown", wakeSound, { once: true });
function windBell(t) {
  if (!sound || paused || exporting || sound.state !== "running") return;
  let tick = Math.floor((t - 13.8) / 30);
  if (tick < 0 || tick === lastBell || mod(t - 13.8, 30) > 0.24) return;
  lastBell = tick;
  let gain = 0.046 / (1 + camera.position.distanceTo(V(-6.6, 4.4, -0.22)) * 0.12);
  for (let [delay, hz] of [
    [0, 1318.51],
    [0.21, 1975.53],
    [0.87, 1318.51],
  ])
    for (let ratio of [1, 2.64]) {
      let o = sound.createOscillator(),
        v = sound.createGain(),
        a = sound.currentTime + delay;
      o.frequency.value = hz * ratio;
      v.gain.setValueAtTime(0.00001, a);
      v.gain.exponentialRampToValueAtTime(gain / (ratio * ratio), a + 0.007);
      v.gain.exponentialRampToValueAtTime(0.00001, a + 2.12);
      o.connect(v).connect(sound.destination);
      o.start(a);
      o.stop(a + 2.14);
    }
}
