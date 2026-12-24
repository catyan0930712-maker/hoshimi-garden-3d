// Fan, palmate and lanceolate silhouettes are shared by the trees and the loose leaves.
function leafPath(c, type, x, y, s, a, col, vein = true) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, s);
  c.fillStyle = col;
  c.beginPath();
  if (type === "maple") {
    c.moveTo(0, 0.34);
    for (let i = 0; i < 7; i++) {
      let b = -2.04 + i * 0.68,
        r = [0.52, 0.81, 0.92, 1.13, 0.92, 0.81, 0.52][i];
      for (let [off, f] of [
        [-0.32, 0.29],
        [-0.21, 0.61],
        [-0.13, 0.52],
        [0, 1],
        [0.135, 0.55],
        [0.21, 0.62],
        [0.32, 0.29],
      ])
        c.lineTo(sin(b + off) * r * f, 0.21 - cos(b + off) * r * f);
    }
  } else if (type === "fan") {
    c.moveTo(0, 0.51);
    c.bezierCurveTo(-0.12, 0.05, -0.57, 0.06, -0.91, -0.23);
    for (let i = 0; i <= 28; i++) {
      let b = lerp(-1, 1, i / 28),
        r = 1.12 + 0.038 * sin(i * 3.4) - 0.29 * exp(-b * b * 240);
      c.lineTo(sin(b) * r, 0.38 - cos(b) * r);
    }
    c.quadraticCurveTo(0.26, 0.07, 0, 0.51);
  } else {
    c.moveTo(0, 0.72);
    c.quadraticCurveTo(-0.46, -0.04, 0.1, -1);
    c.quadraticCurveTo(0.37, 0.03, 0, 0.72);
  }
  c.closePath();
  c.fill();
  if (vein) {
    c.strokeStyle = "#71332866";
    c.lineWidth = 0.028;
    c.beginPath();
    c.moveTo(0, 0.91);
    c.lineTo(0, 0.27);
    for (let i = -1; i <= 1; i++) {
      c.moveTo(0, 0.28);
      c.lineTo(i * (type === "blade" ? 0.04 : 0.45), -0.43);
    }
    c.stroke();
  }
  c.restore();
}
const palettes = {
  maple: ["#771229", "#ad0e1c", "#d51e15", "#f83c16", "#ff721d"],
  fire: ["#b0321e", "#dc4218", "#f57219", "#ffa52c", "#ffd34c"],
  fan: ["#b8730a", "#de900b", "#f5b30a", "#ffda24", "#fff076"],
  green: ["#194d45", "#216443", "#40834a", "#6c9935", "#b4b539"],
  cedar: ["#19394b", "#1d4a49", "#305c47", "#467247", "#718849"],
};
let leafMaps = {};
function spray(type, light = 0, single = false) {
  let key = [type, light, single].join();
  if (leafMaps[key]) return leafMaps[key];
  let form = type === "fire" ? "maple" : type === "cedar" || type === "green" ? "blade" : type,
    cols = palettes[type];
  let m = painted(
    256,
    256,
    (c) => {
      if (single) {
        leafPath(c, form, 128, 131, 116, 0, cols[clamp(2 + light, 0, 4)]);
        return;
      }
      for (let j = 0; j < 9; j++) {
        let a = j * 2.4,
          r = rand(24, 82),
          x = 128 + r * cos(a),
          y = 128 + r * sin(a);
        c.strokeStyle = "#663f2faa";
        c.lineWidth = 1.3;
        c.beginPath();
        c.moveTo(128, 151);
        c.lineTo(x, y);
        c.stroke();
        for (let i = 0; i < 20; i++) {
          let b = rand(0, tau),
            d = rand(0, 38),
            xx = x + d * cos(b),
            yy = y + d * sin(b);
          if (hypot(xx - 128, yy - 128) > 106) continue;
          let k = clamp(Math.floor(2.4 + light + (128 - yy) / 110 + rand(-1.5, 1.25)), 0, 4);
          leafPath(c, form, xx, yy, rand(11, 23), b + pi / 2, cols[k], i > 15);
        }
      }
    },
    true,
    true,
  );
  m.userData.foliage = true;
  m.shadowSide = T.DoubleSide;
  leafMaps[key] = m;
  return m;
}
function fallen(p, x, y, z, s, type = "maple", a = rand(0, tau)) {
  let o = plane(p, x, y, z, s, s, spray(type, pick([-1, 0, 1, 2]), true));
  o.rotation.order = "YXZ";
  o.rotation.set(-pi / 2 + rand(-0.09, 0.09), a, rand(-0.08, 0.08));
  return o;
}
function tuft(p, x, y, z, s, c = leaf, count = 8) {
  for (let i = 0; i < count; i++) {
    let a = i * 2.4,
      b = rand(0.34, 0.97) * s,
      h = rand(0.4, 1.15) * s;
    let dx = cos(a) * b,
      dz = sin(a) * b,
      w = 0.085 * s;
    let v = [
      [x - w * sin(a), y, z + w * cos(a)],
      [x + w * sin(a), y, z - w * cos(a)],
      [x + dx * 0.48 + w * sin(a), y + h * 0.78, z + dz * 0.48 - w * cos(a)],
      [x + dx * 0.48 - w * sin(a), y + h * 0.78, z + dz * 0.48 + w * cos(a)],
      [x + dx, y + h, z + dz],
    ];
    mesh(p, geometry(v, [0, 1, 2, 0, 2, 3, 3, 2, 4]), tint(c, rand(0.69, 1.47)));
  }
}
function fern(p, x, y, z, s) {
  for (let j = 0; j < 7; j++) {
    let a = j * 2.4,
      q = group(p, x, y, z);
    q.rotation.y = a;
    q.scale.setScalar(s * rand(0.72, 1.15));
    tube(
      q,
      [
        [0, 0, 0],
        [0.27, 0.4, 0],
        [0.61, 0.35, 0],
      ],
      0.012,
      leaf,
      6,
      4,
    );
    for (let i = 1; i < 7; i++)
      for (let k of [-1, 1]) {
        let u = i / 7;
        let o = ell(
          q,
          0.6 * u,
          0.43 * sin(2.16 * u),
          k * 0.077,
          0.055,
          0.018,
          0.14 * (1 - 0.47 * u),
          i < 4 ? 0x42753b : 0x81aa33,
          0,
        );
        o.rotation.y = k * 0.42;
      }
  }
}
function rock(p, x, y, z, w, h, d, withMoss = true) {
  let o = ell(p, x, y, z, w, h, d, pick([0x77717b, 0x8b8384, 0x706c75, 0x9a9290]), 0);
  o.rotation.y = rand(-0.48, 0.48);
  o.rotation.z = rand(-0.16, 0.16);
  if (withMoss) {
    for (let i = 0; i < 4; i++)
      ell(
        p,
        x + rand(-0.4, 0.4) * w,
        y + h * rand(0.58, 0.78),
        z + rand(-0.35, 0.35) * d,
        w * rand(0.32, 0.57),
        h * 0.21,
        d * 0.5,
        pick([moss, 0x637a33, 0x9ba83d]),
        2,
      );
  }
  return o;
}
function cluster(p, x, y, z, w, h, d, type, brightness = 0, density = 1) {
  let q = group(p, x, y, z),
    n = Math.ceil(23 * density);
  for (let i = 0; i < n; i++) {
    let a = i * 2.4,
      b = rand(-0.9, 0.96),
      r = sqrt(1 - b * b) * rand(0.12, 0.86),
      u = r * cos(a),
      v = r * sin(a),
      s = rand(0.71, 1.25),
      m = spray(type, clamp(Math.round(brightness + b * 0.95 + u * 0.43), -2, 2));
    let o = plane(q, w * u, h * b * 0.76, d * v, w * s * 1.38, max(h * 0.97, w * 0.65) * s, m);
    o.rotation.order = "YXZ";
    o.rotation.set(rand(-1.32, 0.38), rand(0, pi), rand(-0.6, 0.6));
    o.castShadow = true;
  }
}
function branch(p, pts, r, c = bark, end = 0.018, n = 9) {
  for (let i = 1; i < pts.length; i++) {
    let a = (i - 1) / (pts.length - 1),
      b = i / (pts.length - 1);
    rod(p, pts[i - 1], pts[i], lerp(r, end, a), c, lerp(r, end, b), n);
    if (i > 1) ell(p, ...pts[i - 1], ...Array(3).fill(lerp(r, end, a) * 1.04), c, 0);
  }
}
function maple(x, y, z, s = 1, type = "maple", skew = 0) {
  let g = group(world, x, y, z);
  g.scale.setScalar(s);
  g.rotation.y = skew;
  shadow(g, 0, 0.025, 0, 2.9, 2.3);
  branch(
    g,
    [
      [0, 0, 0],
      [-0.12, 1.17, 0.03],
      [0.12, 2.3, 0],
      [-0.36, 3.2, 0.12],
      [-0.25, 4.43, 0.09],
    ],
    0.22,
    bark,
    0.036,
  );
  for (let i = 0; i < 11; i++) {
    let a = 2.4 * i,
      r = 1.56 - i * 0.083,
      dx = r * cos(a),
      dz = r * sin(a),
      h = 2.38 + 0.203 * i;
    let q = mobile(g, 0, 1.35 + i * 0.157, 0);
    let dy = h - q.position.y;
    branch(
      q,
      [
        [0, 0, 0],
        [dx * 0.38, dy * 0.49, dz * 0.44],
        [dx * 0.8, dy * 0.66, dz * 0.82],
        [dx, dy, dz],
      ],
      0.09,
    );
    for (let j = 0; j < 3; j++) {
      let xx = dx + rand(-0.43, 0.43),
        yy = dy + rand(-0.11, 0.35),
        zz = dz + rand(-0.43, 0.43);
      rod(q, [dx * 0.65, dy * 0.58, dz * 0.65], [xx, yy, zz], 0.033, bark, 0.009);
      cluster(q, xx, yy, zz, rand(0.67, 1.12), rand(0.31, 0.49), 0.78, type, i < 3 ? -0.55 : 0.18, 0.62);
    }
    motions.push(
      (t) => (q.rotation.z = 0.014 * sin(1.2 * t + i) + wind(t, x, z) * (0.07 + 0.025 * sin(t * 4 + i))),
    );
  }
  for (let j = 0; j < 39; j++) {
    let a = rand(0, tau),
      r = rand(0.28, 1.98),
      xx = x + s * r * cos(a),
      zz = z + s * r * sin(a);
    if (abs(xx) < 11.85 && abs(zz) < 11.85) fallen(world, xx, y + 0.032, zz, rand(0.1, 0.24), type);
  }
}
function ginkgo() {
  let g = group(world, -0.78, 2.97, -5.53);
  branch(
    g,
    [
      [0, 0, 0],
      [-0.19, 0.98, 0.03],
      [0.07, 2.17, 0],
      [-0.39, 3.61, 0.13],
      [-0.21, 5.5, 0.16],
      [0.15, 7.46, 0.03],
      [0.25, 8.48, 0],
    ],
    0.73,
    bark,
    0.066,
    13,
  );
  for (let i = 0; i < 17; i++) {
    let a = i * 2.4,
      r = rand(1.18, 2.43),
      x = cos(a),
      z = sin(a);
    branch(
      g,
      [
        [0, 0.95, 0],
        [x * 0.57, 0.27, z * 0.57],
        [x * 0.98, 0.07, z * 0.97],
        [x * r, -0.04, z * r],
      ],
      0.26,
      i % 2 ? 0x62412b : bark,
      0.034,
    );
    tube(
      g,
      [
        [x * 0.69, 0.16, z * 0.69],
        [x * 0.57 - 0.14, 1.04, z * 0.57],
        [x * 0.5, 2.14, z * 0.5],
        [x * 0.38 - 0.35, 3.5, z * 0.38],
      ],
      0.034,
      0x71452b,
      11,
    );
  }
  for (let i = 0; i < 21; i++) {
    let a = i * 2.4,
      h = 4.27 + i * 0.202,
      r = (i < 6 ? 2.43 : 2.72 - (i - 6) * 0.145) * rand(0.76, 1.08),
      x = r * cos(a),
      z = r * sin(a),
      base = 1.95 + i * 0.197,
      q = mobile(g, -0.12, base, 0),
      dy = h - base;
    branch(
      q,
      [
        [0, 0, 0],
        [x * 0.44, dy * 0.34, z * 0.38],
        [x * 0.61, dy * 0.73, z * 0.72],
        [x, dy, z],
      ],
      0.238 - i * 0.006,
      bark,
      0.036,
    );
    for (let j = 0; j < 5; j++) {
      let dx = x + rand(-0.62, 0.62),
        dz = z + rand(-0.58, 0.58),
        yy = dy + rand(-0.25, 0.77);
      branch(
        q,
        [
          [x * 0.53, dy * 0.62, z * 0.54],
          [dx * 0.82, yy * 0.8, dz * 0.84],
          [dx, yy, dz],
        ],
        0.066,
        bark,
        0.012,
        6,
      );
      cluster(q, dx, yy, dz, 0.83, 0.67, 0.79, "fan", i < 5 ? -0.38 : 0.49, 0.76);
    }
    motions.push(
      (t) => (q.rotation.z = 0.009 * sin(t + i) + wind(t, -1, -5) * (0.055 + 0.018 * sin(3.7 * t + i))),
    );
  }
  for (let i = 0; i < 3; i++) {
    let x = -1.84 + i * 0.88;
    branch(
      world,
      [
        [x + 0.38, 3.13, -4.83],
        [x, 2.88, -4.12],
        [x - 0.13, 1.92, -4.05],
        [x + 0.16, 1.43, -4.04],
        [x - 0.21, 0.44, -4.08],
        [x - 0.6, 0.05, -3.76],
      ],
      0.18,
      bark,
      0.035,
    );
    branch(
      world,
      [
        [x - 0.1, 1.92, -4.04],
        [x + 0.34, 1.58, -4],
        [x + 0.48, 1.04, -4.05],
      ],
      0.068,
    );
  }
}
function pineTree(p, x, y, z, s = 1, tilt = 1) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  let path = [
    [0, 0, 0],
    [0.18 * tilt, 0.75, 0],
    [-0.06 * tilt, 1.35, 0.04],
    [0.75 * tilt, 2.05, 0.09],
    [1.61 * tilt, 2.61, 0.12],
    [2.37 * tilt, 3, 0.19],
  ];
  branch(g, path, 0.21, bark, 0.052);
  for (let i = 0; i < 7; i++) {
    let a = i * 2.4,
      k = i < 3 ? 2 : i < 5 ? 3 : 4,
      x = path[k][0] + cos(a) * 0.86,
      z = sin(a) * 0.84,
      y = path[k][1] + 0.52;
    branch(g, [path[k], [x * 0.75, y - 0.17, z * 0.72], [x, y, z]], 0.072);
    cluster(g, x, y, z, 0.9, 0.32, 0.7, "green", -0.7, 0.74);
  }
  cluster(g, 2.3 * tilt, 3.04, 0.19, 1, 0.36, 0.74, "green", 0, 0.8);
}
function cedarTree(x, z, s) {
  let g = group(world, x, 2.97, z);
  cyl(g, 0, s * 0.45, 0, 0.19, s * 0.9, bark, 0.046, 9);
  for (let i = 0; i < 8; i++) {
    let h = 0.21 + i * 0.099,
      r = 1.32 - i * 0.135;
    for (let j = 0; j < 7; j++) {
      let a = (j * tau) / 7 + i * 2.4,
        dx = r * cos(a),
        dz = r * sin(a);
      rod(g, [0, h * s + 0.24, 0], [dx, h * s - 0.17, dz], 0.048, bark, 0.008);
      let o = plane(g, dx * 0.59, h * s, dz * 0.59, r * 1.93, 1.58, spray("cedar", i < 4 ? -1 : 0));
      o.rotation.set(-0.82, a, 0.14 * sin(a));
      o.castShadow = true;
    }
  }
}
function bambooGrove() {
  for (let i = 0; i < 39; i++) {
    let x = rand(-11.65, -3.18),
      z = rand(-11.69, -9.46),
      h = rand(5, 9.14),
      g = group(world, x, 0, z);
    g.rotation.z = rand(-0.064, 0.064);
    let r = rand(0.055, 0.11);
    cyl(g, 0, h / 2, 0, r, h, 0x557343, r * 0.59, 8);
    for (let j = 0.44; j < h; j += 0.61)
      cyl(g, 0, j, 0, r * (1.08 - (j / h) * 0.37), 0.028, 0x9aa453, r * (1.08 - (j / h) * 0.37), 8);
    for (let j = 0; j < 6; j++) {
      let a = j * 2.4 + i,
        dx = 0.56 * cos(a),
        dz = 0.56 * sin(a),
        y = h - j * 0.49;
      rod(g, [0, y - 0.28, 0], [dx, y, dz], 0.016, pine, 0.007);
      let o = plane(g, dx, y, dz, 1.56, 0.94, spray("green", -1));
      o.rotation.set(-0.35, a, 0.06);
    }
  }
}
function persimmon() {
  let g = group(world, -3.46, 0, -8.51);
  branch(
    g,
    [
      [0, 0, 0],
      [0.12, 2.2, 0],
      [-0.16, 3.75, 0],
      [0.28, 5.49, 0],
    ],
    0.18,
  );
  for (let i = 0; i < 14; i++) {
    let a = i * 2.4,
      x = 1.32 * cos(a),
      z = 0.94 * sin(a),
      y = 3.66 + i * 0.17;
    branch(
      g,
      [
        [0, y - 1.71, 0],
        [x * 0.59, y - 0.96, z * 0.6],
        [x, y, z],
      ],
      0.06,
    );
    for (let j = 0; j < 4; j++) {
      let xx = x + rand(-0.28, 0.28),
        yy = y + rand(-0.38, 0.28),
        zz = z + rand(-0.25, 0.25);
      rod(g, [x * 0.82, y - 0.42, z * 0.82], [xx, yy, zz], 0.018, bark, 0.006);
      ell(g, xx, yy - 0.09, zz, 0.115, 0.093, 0.112, orange, 2);
      ell(g, xx, yy, zz, 0.061, 0.019, 0.062, leaf, 0);
    }
  }
}
const flowerColors = [0xee3542, 0xff771f, 0x9271ed, 0xffbd29, 0xf76490, 0xffe8ac, 0x7151cf];
function flower(p, x, y, z, size, kind = 0, color = flowerColors[kind], lean = 0) {
  let g = group(p, x, y, z);
  g.rotation.set(rand(-0.28, 0.18), rand(-0.5, 0.5), lean);
  g.scale.setScalar(size);
  if (kind === 6) {
    for (let j = 0; j < 18; j++) {
      let a = j * 2.4;
      ell(g, 0.23 * cos(a), j * 0.16 - 0.16, 0.23 * sin(a), 0.21, 0.24, 0.19, j % 2 ? color : 0xb397ff, 0);
    }
    return g;
  }
  let n = [16, 22, 8, 25, 8, 26][kind],
    petal = [0.42, 0.38, 0.46, 0.19, 0.36, 0.16][kind];
  for (let i = 0; i < n; i++) {
    let a = i * 2.4,
      u = (i + 0.5) / n,
      r = kind === 2 || kind === 4 ? 0.53 : 0.19 + 0.52 * u;
    if (kind === 2 || kind === 4) a = (i * tau) / n;
    let q = group(g, r * cos(a), (1 - u) * (kind < 2 ? 0.65 : 0.34), r * sin(a));
    q.rotation.y = -a;
    let o = ell(
      q,
      0,
      0,
      0,
      kind < 2 ? 0.28 : 0.51,
      kind < 2 ? 0.14 : 0.085,
      petal,
      tint(color, 0.74 + 0.44 * u),
      0,
    );
    o.rotation.z = kind < 2 ? 0.63 - u * 0.26 : kind === 3 ? 0.65 - u * 0.38 : 0.14 + 0.18 * sin(i);
  }
  ell(g, 0, kind < 2 ? 0.49 : 0.18, 0, 0.23, 0.16, 0.23, kind === 2 ? ink : kind < 2 ? color : yellow, 2);
  return g;
}
function bouquet(p, x, y, z, s = 1, kind = 0, count = 8, color = flowerColors[kind]) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  for (let j = 0; j < count; j++) {
    let a = j * 2.4,
      r = 0.24 * sqrt(j / count),
      dx = r * cos(a),
      dz = r * sin(a),
      h = 0.49 - 0.21 * r + rand(-0.09, 0.1);
    rod(g, [0, 0, 0], [dx, h, dz], 0.009, leaf, 0.006, 5);
    flower(
      g,
      dx,
      h,
      dz,
      kind === 6 ? 0.094 : 0.118,
      kind,
      j % 4 ? color : tint(color, 1.4),
      -dx * 1.15,
    ).rotation.x = kind === 6 ? 0.14 : 0.55 + dz * 1.6;
    ell(g, dx * 0.84, h * 0.61, dz * 0.88, 0.046, 0.158, 0.029, pine, 0).rotation.z = -dx * 3;
  }
  return g;
}
function lily(p, x, y, z, s = 1) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  cyl(g, 0, 0.28, 0, 0.009, 0.56, leaf, 0.007, 5);
  for (let i = 0; i < 8; i++) {
    let q = group(g, 0, 0.55, 0);
    q.rotation.y = (i * pi) / 4;
    let c = i % 2 ? red : 0xfa203a;
    tube(
      q,
      [
        [0, 0, 0],
        [0.06, 0.04, 0.02],
        [0.105, 0.095, 0.03],
        [0.15, 0.036, 0],
        [0.13, -0.02, -0.02],
      ],
      0.013,
      c,
      7,
      4,
    );
    tube(
      q,
      [
        [0, 0, 0],
        [0.06, 0.087, 0],
        [0.19, 0.173, 0.02],
      ],
      0.0038,
      scarlet,
      5,
      3,
    );
    ell(q, 0.19, 0.173, 0.02, 0.009, 0.006, 0.005, yellow, 0);
  }
}
function grass(p, x, y, z, s = 1) {
  let g = sway(p, x, y, z, 0.51, x + z);
  g.scale.setScalar(s);
  tuft(g, 0, 0, 0, 0.52, 0xb0a248, 14);
  for (let i = 0; i < 7; i++) {
    let a = i * 2.4,
      dx = 0.29 * cos(a),
      dz = 0.29 * sin(a),
      h = rand(0.62, 1.21);
    rod(g, [0, 0, 0], [dx, h, dz], 0.007, bamboo, 0.004, 4);
    for (let j = 0; j < 7; j++)
      ell(
        g,
        dx * (1 + j * 0.05),
        h + j * 0.032,
        dz,
        0.024,
        0.07,
        0.018,
        j % 2 ? cream : 0xffd889,
        0,
      ).rotation.z = -dx * 1.7 + rand(-0.32, 0.32);
  }
}
