"use strict";
const T = THREE,
  pi = Math.PI,
  tau = 2 * pi,
  { sin, cos, sqrt, abs, min, max, pow, exp, atan2, hypot } = Math;
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  C = (c) => new T.Color(c),
  clamp = (x, a = 0, b = 1) => max(a, min(b, x)),
  lerp = (a, b, u) => a + (b - a) * u,
  smooth = (u) => ((u = clamp(u)), u * u * (3 - 2 * u)),
  ease = (t, a, b) => smooth((t - a) / (b - a)),
  pulse = (t, a, b, c, d) => ease(t, a, b) * (1 - ease(t, c, d)),
  mod = (x, m) => ((x % m) + m) % m;
let seed = 14627;
function rand(a = 0, b = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return lerp(a, b, seed / 4294967296);
}
const pick = (a) => a[Math.floor(rand(0, a.length))],
  tint = (c, v) => C(c).multiplyScalar(v).getHex(),
  blend = (a, b, u) => C(a).lerp(C(b), u).getHex();
const ink = 0x302739,
  wood = 0x75432d,
  oak = 0xb16938,
  cedar = 0x542c23,
  bark = 0x503329,
  cream = 0xffedc4,
  paper = 0xfff4d7,
  white = 0xfff9ed,
  red = 0xe83c1a,
  vermilion = 0xc42615,
  scarlet = 0xff4823,
  orange = 0xff8226,
  yellow = 0xffc126,
  gold = 0xe9a23c,
  brass = 0xd69938,
  bronze = 0x8a5523,
  slate = 0x394152,
  roofBlue = 0x41465c,
  stone = 0xaca697,
  grey = 0x85838a,
  moss = 0x91ac43,
  leaf = 0x4a783b,
  pine = 0x215245,
  bamboo = 0xa3a853,
  teal = 0x236574,
  blue = 0x246ca0,
  clay = 0xb25437,
  rose = 0xff6881;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(31, 1, 0.025, 180),
  renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
document.body.append(renderer.domElement);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.localClippingEnabled = true;
const hemi = new T.HemisphereLight(0xffebed, 0xe4c5cd, 1.53),
  sun = new T.DirectionalLight(0xffdf9a, 2.54);
scene.add(hemi, sun);
sun.position.set(15, 23, -13);
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -19, right: 19, bottom: -19, top: 19, near: 0.1, far: 72 });
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.013;
sun.shadow.bias = -0.00024;
scene.fog = new T.FogExp2(0xffe6ca, 0.0032);
const motions = [],
  clockU = { value: 0 },
  nearEvents = { bird: -99, cat: -99, fox: -99, fish: -99 };
let cycle = 0;
const wind = (t, x = 0, z = 0) => {
  let u = mod(t + 0.154 * x + 0.05 * z, 30);
  return pulse(u, 11, 12.45, 13.1, 16.6);
};
const cloud = (t, x = 0, z = 0) => pulse(mod(t + 0.19 * x + 0.07 * z, 90), 51, 57, 63, 71),
  alignTime = 60.4;
function add(p, o, x = 0, y = 0, z = 0) {
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
const group = (p, ...xyz) => add(p, new T.Group(), ...xyz),
  world = group(scene),
  water = group(scene),
  effects = group(scene);
function mobile(p, ...xyz) {
  let g = group(p, ...xyz);
  g.userData.mobile = true;
  return g;
}
function loose(p, ...xyz) {
  let g = group(p, ...xyz);
  g.userData.loose = true;
  return g;
}
const matCache = new Map();
function material(c) {
  if (c?.isMaterial) return c;
  if (!matCache.has(c)) {
    let m = new T.MeshStandardMaterial({ color: c, side: T.DoubleSide, roughness: 0.8 });
    m.userData.solid = true;
    matCache.set(c, m);
  }
  return matCache.get(c);
}
const flat = (color, opacity = 1) =>
    new T.MeshBasicMaterial({
      color,
      side: T.DoubleSide,
      opacity,
      transparent: opacity < 1,
      depthWrite: opacity >= 1,
    }),
  glass = new T.MeshPhongMaterial({
    color: 0xb4dded,
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
    side: T.DoubleSide,
    shininess: 85,
  });
const glow = flat(0xffe79a),
  starLight = flat(0xbffaff),
  hot = flat(0xffb739),
  edgeMat = new T.LineBasicMaterial({ color: 0x332037, transparent: true, opacity: 0.46, depthWrite: false });
const boxGeo = new T.BoxGeometry(),
  boxEdges = new T.EdgesGeometry(boxGeo),
  sphereGeo = new T.SphereGeometry(1, 14, 10),
  smallGeo = new T.IcosahedronGeometry(1, 0),
  roundGeo = new T.IcosahedronGeometry(1, 1),
  cylCache = new Map(),
  torCache = new Map();
function mesh(p, g, c, x = 0, y = 0, z = 0, outline = false) {
  let o = add(p, new T.Mesh(g, material(c)), x, y, z);
  o.castShadow = o.receiveShadow = !o.material.transparent && !o.material.isMeshBasicMaterial;
  if (outline) o.add(new T.LineSegments(g === boxGeo ? boxEdges : new T.EdgesGeometry(g, 32), edgeMat));
  return o;
}
function box(p, x, y, z, w, h, d, c, e = false) {
  let o = mesh(p, boxGeo, c, x, y, z, e);
  o.scale.set(w, h, d);
  return o;
}
function ell(p, x, y, z, w, h, d, c, detail = 1) {
  let o = mesh(p, detail === 0 ? smallGeo : detail === 2 ? roundGeo : sphereGeo, c, x, y, z);
  o.scale.set(w, h, d);
  return o;
}
function cyl(p, x, y, z, r, h, c, top = r, n = 16, e = false) {
  let ratio = top / r,
    k = n + "_" + ratio;
  if (!cylCache.has(k)) cylCache.set(k, new T.CylinderGeometry(ratio, 1, 1, n));
  let o = mesh(p, cylCache.get(k), c, x, y, z, e);
  o.scale.set(r, h, r);
  return o;
}
function rod(p, a, b, r, c, r2 = r, n = 8) {
  let v = V(...b).sub(V(...a)),
    o = cyl(
      p,
      ...V(...a)
        .addScaledVector(v, 0.5)
        .toArray(),
      r,
      max(0.00001, v.length()),
      c,
      r2,
      n,
    );
  o.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize());
  return o;
}
function ring(p, x, y, z, r, t, c, axis = "z", n = 32, arc = tau) {
  let k = [r, t, n, arc].join();
  if (!torCache.has(k)) torCache.set(k, new T.TorusGeometry(r, t, 6, n, arc));
  let o = mesh(p, torCache.get(k), c, x, y, z);
  if (axis === "y") o.rotation.x = pi / 2;
  if (axis === "x") o.rotation.y = pi / 2;
  return o;
}
function tube(p, pts, r, c, n = 14, sides = 6) {
  return mesh(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((a) => V(...a))), n, r, sides), c);
}
function geometry(verts, indices, uv) {
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(verts.flat(), 3));
  if (indices) g.setIndex(indices);
  if (uv) g.setAttribute("uv", new T.Float32BufferAttribute(uv.flat(), 2));
  g.computeVertexNormals();
  return g;
}
function quad(p, a, b, c, d, m) {
  return mesh(
    p,
    geometry(
      [a, b, c, d],
      [0, 1, 2, 0, 2, 3],
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ],
    ),
    m,
  );
}
function plane(p, x, y, z, w, h, m, horiz = false) {
  let o = mesh(p, new T.PlaneGeometry(w, h), m, x, y, z);
  if (horiz) o.rotation.x = -pi / 2;
  return o;
}
function polygon(points, holes = []) {
  let path = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  for (let a of holes) path.holes.push(new T.Path(a.map(([x, y]) => new T.Vector2(x, y))));
  return path;
}
function slab(p, pts, y, h, c, holes = [], bevel = 0) {
  let o = mesh(
    p,
    new T.ExtrudeGeometry(
      polygon(
        pts.map(([x, z]) => [x, -z]),
        holes.map((a) => a.map(([x, z]) => [x, -z])),
      ),
      { depth: h, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 },
    ),
    c,
    0,
    y,
    0,
  );
  o.rotation.x = -pi / 2;
  return o;
}
const circle = (x, y, r, n = 48, from = 0, to = tau) =>
  Array.from({ length: n + 1 }, (_, i) => [
    x + r * cos(lerp(from, to, i / n)),
    y + r * sin(lerp(from, to, i / n)),
  ]);
function canvasMap(w, h, draw) {
  let a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  draw(a.getContext("2d"), w, h);
  let t = new T.CanvasTexture(a);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function painted(w, h, draw, basic = false, alpha = false) {
  let opt = { map: canvasMap(w, h, draw), side: T.DoubleSide, alphaTest: alpha ? 0.36 : 0 };
  return basic ? new T.MeshBasicMaterial(opt) : new T.MeshStandardMaterial(opt);
}
function label(p, x, y, z, w, h, text, bg = "#fae6b1", fg = "#522e26", vertical = false) {
  let W = vertical ? 196 : 512,
    H = Math.round((W * h) / w);
  let m = painted(W, H, (c) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.strokeStyle = fg;
    c.lineWidth = 2;
    c.strokeRect(7, 7, W - 14, H - 14);
    c.fillStyle = fg;
    c.textAlign = "center";
    c.textBaseline = "middle";
    let a = vertical ? [...text] : text.split("|");
    c.font = "bold " + Math.min(W * 0.73, H / (a.length + 0.45)) + 'px "KaiTi","Yu Mincho",serif';
    a.forEach((v, i) => c.fillText(v, W / 2, (H * (i + 0.55)) / a.length, W * 0.87));
  });
  return plane(p, x, y, z, w, h, m);
}
const radial = canvasMap(128, 128, (c) => {
  let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let [a, v] of [
    [0, 1],
    [0.17, 0.74],
    [0.46, 0.31],
    [0.76, 0.07],
    [1, 0],
  ])
    g.addColorStop(a, "rgba(255,255,255," + v + ")");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});
const shade = new T.MeshBasicMaterial({
  color: 0x35203f,
  map: radial,
  transparent: true,
  opacity: 0.54,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2,
  side: T.DoubleSide,
});
function shadow(p, x, y, z, w, d) {
  return plane(p, x, y + 0.006, z, w, d, shade, true);
}
function halo(p, x, y, z, s, c = 0xffb139, alpha = 0.42) {
  let m = new T.SpriteMaterial({
    map: radial,
    color: c,
    blending: T.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    opacity: alpha,
  });
  let o = add(p, new T.Sprite(m), x, y, z);
  o.scale.set(s, s, 1);
  return o;
}
function sway(p, x, y, z, a = 0.1, phase = 0) {
  let q = mobile(p, x, y, z);
  motions.push((t) => {
    let f = wind(t, x, z);
    q.rotation.z = a * (0.12 * sin(1.7 * t + phase) + f * (0.84 + 0.32 * sin(4.3 * t + phase)));
    q.rotation.x = a * 0.21 * sin(1.31 * t + phase);
  });
  return q;
}
const batchMat = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.76 });
function bake(root) {
  root.updateWorldMatrix(true, true);
  let inv = root.matrixWorld.clone().invert(),
    bins = new Map(),
    remove = [];
  function collect(o) {
    if (o.userData.loose) return;
    if (o !== root && o.userData.mobile) {
      bake(o);
      return;
    }
    if (o.isMesh || o.isLineSegments) {
      let m = o.material,
        plain = m.userData.solid,
        key = plain ? batchMat : m,
        g = o.geometry,
        at = g.attributes;
      let a = bins.get(key);
      if (!a || a.v.length > 360000) {
        if (a) flush(key, a);
        a = { v: [], n: [], u: [], c: [], i: [], line: o.isLineSegments };
        bins.set(key, a);
      }
      let k = a.v.length / 3,
        mm = inv.clone().multiply(o.matrixWorld),
        nm = new T.Matrix3().getNormalMatrix(mm),
        q = V();
      for (let i = 0; i < at.position.count; i++) {
        q.fromBufferAttribute(at.position, i).applyMatrix4(mm);
        a.v.push(q.x, q.y, q.z);
        if (at.normal) {
          q.fromBufferAttribute(at.normal, i).applyNormalMatrix(nm);
          a.n.push(q.x, q.y, q.z);
        }
        if (m.map) a.u.push(at.uv?.getX(i) || 0, at.uv?.getY(i) || 0);
        if (plain) a.c.push(m.color.r, m.color.g, m.color.b);
      }
      for (let i = 0; i < (g.index?.count || at.position.count); i++)
        a.i.push(k + (g.index ? g.index.getX(i) : i));
      remove.push(o);
    }
    for (let child of [...o.children]) collect(child);
  }
  function flush(m, a) {
    let g = new T.BufferGeometry();
    for (let [key, val, n] of [
      ["position", a.v, 3],
      ["normal", a.n, 3],
      ["uv", a.u, 2],
      ["color", a.c, 3],
    ])
      if (val.length) g.setAttribute(key, new T.Float32BufferAttribute(val, n));
    g.setIndex(a.i);
    let o = a.line ? new T.LineSegments(g, m) : new T.Mesh(g, m);
    o.castShadow = o.receiveShadow = !a.line && !m.transparent && !m.isMeshBasicMaterial;
    root.add(o);
  }
  collect(root);
  for (let o of remove) o.removeFromParent();
  for (let [m, a] of bins) flush(m, a);
}
function woodTexture(base) {
  return painted(512, 128, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) {
      let y = rand(0, h),
        x = rand(-230, w);
      c.strokeStyle = pick(["#faba6226", "#230e201a", "#341a1424", "#f3be7314"]);
      c.lineWidth = rand(0.3, 2.3);
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x + 115, y + rand(-6, 6), x + 140, y + rand(-3, 3), x + rand(160, 420), y);
      c.stroke();
    }
  });
}
const timber = woodTexture("#855032"),
  plank = woodTexture("#ac683d"),
  darkWood = woodTexture("#563125");
function stoneTex(base) {
  return painted(256, 256, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5100; i++) {
      c.fillStyle = pick(["#36294018", "#fff0c52e", "#492e3120", "#fff7cc19"]);
      c.beginPath();
      c.ellipse(
        rand(0, w),
        rand(0, h),
        rand(0.3, i < 160 ? 14 : 2),
        rand(0.3, i < 160 ? 8 : 2),
        rand(0, pi),
        0,
        tau,
      );
      c.fill();
    }
  });
}
const granite = stoneTex("#aaa297"),
  basalt = stoneTex("#75717a"),
  sand = stoneTex("#e4d6b9"),
  pottery = stoneTex("#995036");
function steam(p, x, y, z, h = 0.6, smoke = false) {
  let g = loose(p, x, y, z);
  for (let i = 0; i < 7; i++) {
    let o = halo(g, 0, 0, 0, 0.1, smoke ? 0xffdfba : 0xfff1d8, 0.2);
    motions.push((t) => {
      let u = mod(t * (smoke ? 0.23 : 0.37) + i / 7, 1);
      o.position.set(
        h * (0.07 * sin(7 * u + t * 2) + 0.13 * u - wind(t, x, z) * 0.62 * u),
        u * h,
        0.05 * sin(8 * u + t),
      );
      o.scale.set(h * (0.14 + 0.21 * u), h * (0.25 + 0.22 * u), 1);
      o.material.opacity = 0.28 * sin(pi * u);
    });
  }
}
function pot(p, x, y, z, r, h, c = clay) {
  let g = group(p, x, y, z);
  cyl(g, 0, h * 0.47, 0, r * 0.67, h * 0.94, c, r, 14);
  cyl(g, 0, h * 0.93, 0, r * 1.06, h * 0.13, c, r * 1.05);
  cyl(g, 0, h, 0, r * 0.91, 0.008, bark);
  return g;
}
function cup(p, x, y, z, s = 1, c = cream) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  cyl(g, 0, 0.077, 0, 0.077, 0.15, c, 0.102, 20);
  ring(g, 0, 0.15, 0, 0.102, 0.008, brass, "y");
  cyl(g, 0, 0.144, 0, 0.095, 0.004, 0x91732a);
  ring(g, 0, 0.05, 0, 0.081, 0.006, teal, "y");
  return g;
}
function lantern(p, x, y, z, s = 1, c = cream) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  ell(g, 0, 0, 0, 0.21, 0.305, 0.21, c === cream ? glow : c);
  for (let i = -4; i <= 4; i++)
    ring(
      g,
      0,
      i * 0.058,
      0,
      0.21 * sqrt(1 - ((i * 0.058) / 0.306) ** 2),
      0.005,
      c === cream ? 0xe6a150 : vermilion,
      "y",
      16,
    );
  for (let k of [-1, 1]) cyl(g, 0, k * 0.29, 0, 0.107, 0.061, ink);
  halo(g, 0, 0, 0.11, 0.98, 0xffad40, 0.27);
  return g;
}
function bucket(p, x, y, z, r = 0.22, h = 0.36, c = oak) {
  let g = pot(p, x, y, z, r, h, c);
  for (let i of [0.2, 0.79]) ring(g, 0, h * i, 0, r * (0.69 + 0.32 * i), 0.013, ink, "y");
  ring(g, 0, h * 0.87, 0, r, 0.013, bronze, "z", 16, pi);
  return g;
}
