// Small inhabitants. All poses are functions of absolute time.
function ear(p, x, y, z, s, col) {
  let q = group(p, x, y, z);
  q.rotation.z = -Math.sign(x) * 0.22;
  q.scale.setScalar(s);
  cyl(q, 0, 0.066, 0, 0.082, 0.18, col, 0.009, 7);
  quad(q, [-0.049, 0.008, 0.067], [0.049, 0.008, 0.067], [0, 0.126, 0.019], [0, 0.126, 0.019], 0xf2a39b);
}
const cat = mobile(studio),
  fur = 0xffdfa3,
  ginger = 0xe68533,
  bodyCat = mobile(cat),
  face = mobile(cat),
  tail = mobile(cat),
  feet = [],
  eyes = [];
shadow(cat, 0, 0.003, 0, 0.72, 0.87);
ell(bodyCat, 0, 0, 0, 0.16, 0.176, 0.269, fur);
ell(bodyCat, 0, 0.066, -0.03, 0.157, 0.132, 0.226, ginger);
for (let z of [-0.16, -0.06, 0.04]) ell(bodyCat, 0, 0.17, z, 0.108, 0.031, 0.02, wood);
ell(face, 0, 0, 0, 0.197, 0.177, 0.161, fur);
ell(face, -0.064, 0.081, 0, 0.123, 0.102, 0.139, ginger);
for (let s of [-1, 1]) {
  ear(face, s * 0.123, 0.103, 0, 0.93, s === 1 ? fur : ginger);
  ell(face, s * 0.047, -0.058, 0.134, 0.068, 0.054, 0.037, white);
  let eye = mobile(face, s * 0.081, 0.004, 0.143);
  eyes.push(eye);
  ell(eye, 0, 0, 0, 0.017, 0.03, 0.009, ink);
  ell(eye, -0.004, 0.011, 0.009, 0.005, 0.007, 0.003, white);
  for (let j = 0; j < 3; j++)
    rod(
      face,
      [s * 0.073, -0.045 - j * 0.012, 0.166],
      [s * 0.236, -0.02 - j * 0.042, 0.125],
      0.002,
      wood,
      0.0005,
      4,
    );
  for (let k of [-1, 1]) {
    let q = mobile(cat, s * 0.096, 0, k * 0.147);
    feet.push(q);
    ell(q, 0, -0.085, 0, 0.054, 0.117, 0.053, fur);
    ell(q, 0, -0.174, 0.024, 0.059, 0.047, 0.08, white);
  }
}
ell(face, 0, -0.038, 0.174, 0.019, 0.013, 0.009, 0x85433a);
ring(face, 0, -0.133, 0, 0.128, 0.018, red, "y");
ell(face, 0, -0.17, 0.125, 0.031, 0.031, 0.031, gold);
tube(
  tail,
  [
    [0, 0, 0],
    [-0.04, 0.06, -0.127],
    [-0.19, 0.093, -0.18],
    [-0.28, 0.12, -0.021],
    [-0.29, 0.121, 0.12],
  ],
  0.048,
  ginger,
);
ell(tail, -0.29, 0.12, 0.12, 0.047, 0.049, 0.061, cream);
function catPath(v, k) {
  let d = sin(k * 2.17),
    pts = [
      [1.41, 0.19, 1.83],
      [1.35, 0.067, 2.72],
      [0.61, 0.052, 3.68],
      [0.23, 0, 4.48],
      ...Array.from({ length: 5 }, (_, i) => [0.23 + 0.12 * d, -0.247 * (i + 1), 4.83 + i * 0.319]),
      [0.1, -1.15, 7.38],
      [2.19, -1.15, 7.64 + 0.27 * d],
      [4.35, -1.17, 7.79 + 0.33 * d],
      [5.14, -1.24, 8.87],
      [5.45, -0.93, 10.34],
    ],
    u = clamp(v) * (pts.length - 1),
    i = min(pts.length - 2, Math.floor(u));
  return V(...pts[i]).lerp(V(...pts[i + 1]), u - i);
}
motions.push((t) => {
  let u = mod(t, 90),
    k = Math.floor(t / 90) + cycle,
    walk = pulse(u, 3, 20, 30, 47),
    awake = pulse(u, 0, 2.6, 47, 49),
    stretch = pulse(u, 0.7, 1.8, 2.21, 3.38),
    reach = pulse(u, 23, 24.5, 25, 26.3),
    pace = pulse(u, 2.7, 3.9, 19, 20.5) + pulse(u, 29.7, 31, 46.4, 47.6),
    look = max(pulse(t - nearEvents.cat, 0, 0.29, 2, 3.5), pulse(u, 65, 65.6, 67.3, 68.8)),
    p = catPath(walk, k),
    dir = catPath(min(0.999, walk) + 0.001, k).sub(catPath(max(0, walk - 0.001), k));
  cat.position.copy(p);
  cat.rotation.y =
    lerp(-0.83, atan2(dir.x, dir.z) + pi * ease(u, 28, 30.4), awake) + tau * (1 - awake) * ease(u, 40, 44);
  let h = 0.151 + 0.133 * awake + 0.008 * sin(t * 2.8) + 0.027 * pace * abs(sin(t * 8));
  bodyCat.position.y = h;
  bodyCat.rotation.x = 0.41 * stretch;
  bodyCat.scale.set(1.13 - 0.13 * awake, 0.84 + 0.16 * awake, 1 + 0.21 * stretch);
  face.position.set(
    -0.061 * (1 - awake),
    0.169 + 0.238 * awake + 0.175 * look - 0.17 * stretch - 0.107 * reach,
    0.202 + 0.055 * awake + 0.092 * stretch,
  );
  face.rotation.set(
    0.26 * (1 - awake) - 0.4 * look + 0.45 * reach,
    0.44 * (1 - awake) +
      look *
        clamp(
          atan2(camera.position.x - cat.position.x + 7.64, camera.position.z - cat.position.z + 4.55) -
            cat.rotation.y,
          -0.72,
          0.72,
        ),
    -0.19 * (1 - awake),
  );
  tail.position.set(0, h - 0.084, -0.18);
  tail.rotation.y = 0.18 * sin(2.1 * t) + awake * 0.19;
  tail.rotation.x = 0.48 * awake;
  eyes.forEach(
    (o) => (o.scale.y = 0.09 + 0.91 * max(awake, look) * (1 - pulse(mod(t, 4.9), 0, 0.08, 0.13, 0.19))),
  );
  feet.forEach((q, i) => {
    let a = sin(t * 8 + [0, pi, pi, 0][i]);
    q.position.y = 0.207 + 0.044 * pace * max(0, a) + (i === 1 ? 0.1 * reach : 0);
    q.rotation.x = -0.58 * a * pace - (i % 2 ? stretch * 0.87 : 0) - (i === 1 ? 1.37 * reach : 0);
    q.scale.y = 0.67 + 0.33 * awake;
  });
});
function foxModel(p, x, y, z, s, col, statue) {
  let q = mobile(p, x, y, z);
  q.scale.setScalar(s);
  if (statue) box(q, 0, -0.13, 0, 0.49, 0.27, 0.52, basalt, true);
  ell(q, 0, 0.272, 0, 0.174, 0.298, 0.171, col);
  ell(q, 0, 0.553, 0, 0.201, 0.169, 0.177, col);
  ell(q, 0, 0.492, 0.151, 0.112, 0.081, 0.143, col);
  ell(q, 0, 0.51, 0.282, 0.031, 0.023, 0.025, ink);
  for (let k of [-1, 1]) {
    ear(q, k * 0.129, 0.661, 0, 1.13, col);
    ell(q, k * 0.085, 0.553, 0.15, 0.036, 0.009, 0.008, ink).rotation.z = k * 0.33;
    ell(q, k * 0.072, 0.143, 0.104, 0.049, 0.152, 0.049, col);
    ell(q, k * 0.127, 0.512, 0.138, 0.033, 0.008, 0.008, vermilion).rotation.z = k * 0.48;
  }
  ell(q, 0, 0.393, 0.121, 0.148, 0.102, 0.052, red);
  tube(
    q,
    [
      [0, 0.11, -0.13],
      [-0.19, 0.13, -0.23],
      [-0.28, 0.18, -0.02],
      [-0.21, 0.096, 0.14],
    ],
    0.087,
    col,
  );
  return q;
}
for (let s of [-1, 1]) {
  foxModel(world, 10.8 + s * 0.63, 3.33, -9.58, 0.78, stone, true);
  cyl(world, 10.81 + s * 0.27, 3.41, -9.82, 0.112, 0.106, white);
  ell(world, 10.81 + s * 0.27, 3.48, -9.82, 0.083, 0.057, 0.083, orange);
}
let fox = foxModel(world, 10.86, 3.03, -6.34, 0.92, white, false);
motions.push((t) => {
  let u = mod(t, 36),
    hide = max(1 - pulse(u, 1, 5, 24, 29), pulse(t - nearEvents.fox, 0, 0.61, 4, 7));
  fox.position.set(10.86 + 0.53 * hide, 3.027 + 0.018 * sin(t * 13) * hide, -6.34 - 2.94 * hide);
  fox.rotation.y = -0.23 + 2.8 * hide + 0.07 * sin(t);
  fox.visible = hide < 0.98;
});
function koi(i) {
  let q = mobile(world),
    p = group(q),
    c = i % 4 === 0 ? gold : white;
  ell(p, 0, 0, 0, 0.118, 0.093, 0.302, c);
  let fin = mobile(p, 0, 0, -0.228);
  for (let s of [-1, 1]) {
    ell(fin, s * 0.059, 0, -0.121, 0.062, 0.019, 0.157, c).rotation.y = -s * 0.46;
    ell(p, s * 0.125, 0, 0.067, 0.072, 0.014, 0.091, c).rotation.y = -s * 0.6;
    ell(p, s * 0.081, 0.029, 0.182, 0.014, 0.013, 0.013, ink);
  }
  for (let s of [-1, 1])
    for (let j = 0; j < 3; j++) {
      let z = 0.11 - j * 0.109;
      ell(
        p,
        s * (0.107 - 0.009 * abs(j - 1)),
        0.021,
        z,
        0.018,
        0.046,
        0.055,
        j === 1 && i % 2 ? ink : vermilion,
        2,
      );
    }
  for (let j = 0; j < 4; j++) {
    let z = 0.184 - j * 0.112;
    ell(
      p,
      0.042 * sin(i + j * 3),
      0.077 * sqrt(1 - (z / 0.302) ** 2),
      z,
      0.065,
      0.026,
      0.065,
      (j + i) % 4 ? vermilion : ink,
      2,
    );
  }
  q.scale.setScalar(rand(0.71, 1.19));
  function pos(t) {
    let a = t * 0.31 + i * 2.4,
      r = 1.03 + 0.15 * (i % 5) + 0.31 * sin(t * 0.32 + i),
      f = pulse(t - nearEvents.fish, 0, 0.72, 2.1, 5.4),
      x = -0.43 + (r + 0.65 * f) * cos(a),
      z = 9.28 + (r + 0.53 * f) * sin(a),
      u = i < 3 ? pulse(mod(t, 11), 4.1, 6.5, 7.1, 9.8) : 0;
    return V(
      lerp(x, -1.65 + 0.19 * (i - 1), u),
      lerp(-0.23 - 0.53 * (0.5 + 0.5 * sin(a * 2 + i)), 0.004, u),
      lerp(z, 10.7 - 0.18 * i, u),
    );
  }
  motions.push((t) => {
    let p = pos(t),
      v = pos(t + 0.02).sub(p);
    q.position.copy(p);
    q.rotation.y = atan2(v.x, v.z) + 0.09 * sin(t * 4 + i);
    fin.rotation.y = 0.42 * sin(t * 5 + i);
  });
}
for (let i = 0; i < 14; i++) koi(i);
let turtle = mobile(world);
ell(turtle, 0, 0.08, 0, 0.19, 0.12, 0.231, 0x596035);
for (let j = 0; j < 7; j++) {
  let a = (j * tau) / 6;
  ell(turtle, j ? 0.102 * cos(a) : 0, j ? 0.16 : 0.2, j ? 0.13 * sin(a) : 0, 0.059, 0.019, 0.066, moss, 0);
}
ell(turtle, 0, 0.092, 0.245, 0.074, 0.069, 0.094, leaf);
for (let s of [-1, 1]) {
  ell(turtle, s * 0.048, 0.122, 0.292, 0.009, 0.01, 0.009, ink);
  for (let k of [-1, 1]) ell(turtle, s * 0.16, 0.043, k * 0.126, 0.076, 0.038, 0.063, leaf);
}
motions.push((t) => {
  let u = mod(t, 48),
    f = pulse(u, 12, 18, 33, 39);
  turtle.position.set(
    lerp(-2.32, -0.52, f),
    0.163 - 0.52 * (pulse(u, 12, 13, 17, 18) + pulse(u, 33, 34, 38, 39)),
    lerp(9.41, 9.11, f) + 0.17 * sin(pi * f),
  );
  turtle.rotation.y = 1.74 - pi * pulse(u, 29, 33, 40, 44);
});
let dragon = mobile(world);
rod(dragon, [0, 0, -0.23], [0, 0, 0.09], 0.012, red, 0.025);
ell(dragon, 0, 0, 0.098, 0.048, 0.034, 0.034, vermilion);
let wings = [];
for (let s of [-1, 1])
  for (let k of [-1, 1]) {
    let q = mobile(dragon, 0, 0, k * 0.037);
    wings.push(q);
    ell(q, s * 0.134, 0, 0, 0.139, 0.004, 0.034, flat(0xc1f8fa, 0.6)).rotation.y = s * k * 0.24;
  }
motions.push((t) => {
  let u = mod(t + 7, 22),
    f = pulse(u, 5, 10, 14, 19),
    v = sin(f * pi);
  dragon.position.set(
    lerp(1.41, 2.86, f) + 0.46 * v * sin(t * 2),
    lerp(0.19, 0.76, f) + 1.08 * v + 0.025 * sin(t * 4),
    lerp(10.71, 0.18, f),
  );
  dragon.rotation.y = -0.71 + sin(t * 0.81) * v;
  wings.forEach((q, i) => (q.rotation.z = (i < 2 ? -1 : 1) * (0.14 + (0.04 + 0.46 * v) * sin(48 * t))));
});

const perches = [
  [6.13, 5.62, 9.28],
  [8.21, 5.62, 9.28],
  [2.08, 3.92, -5.27],
  [7.77, 5.62, 9.28],
];
for (let i = 0; i < 5; i++) {
  let crow = i === 4,
    q = mobile(world),
    c = crow ? ink : oak,
    w = [];
  q.scale.setScalar(crow ? 2 : 1);
  ell(q, 0, 0.114, 0, 0.08, 0.087, 0.13, crow ? ink : cream);
  ell(q, 0, 0.152, -0.027, 0.079, 0.062, 0.12, c);
  ell(q, 0, 0.196, 0.08, 0.076, 0.072, 0.07, c);
  rod(q, [0, 0.19, 0.13], [0, 0.184, 0.199], 0.023, crow ? ink : bronze, 0.002);
  ell(q, 0, 0.124, -0.16, 0.043, 0.014, 0.12, c).rotation.x = 0.21;
  for (let s of [-1, 1]) {
    ell(q, s * 0.052, 0.21, 0.119, 0.011, 0.011, 0.009, crow ? grey : ink);
    rod(q, [s * 0.03, 0.07, 0], [s * 0.03, 0, 0.01], 0.006, wood);
    let b = mobile(q, s * 0.05, 0.148, 0);
    w.push(b);
    ell(b, s * 0.099, 0, -0.041, 0.146, 0.016, 0.061, crow ? ink : wood);
    for (let j = 0; j < 4; j++)
      ell(b, s * (0.19 + j * 0.016), 0, -0.103 + j * 0.032, 0.083, 0.008, 0.019, crow ? ink : cedar, 2);
  }
  motions.push((t) => {
    let u = mod(t + i * 0.19, 30),
      f = max(pulse(u, 10, 11.86, 17, 20), pulse(t - nearEvents.bird, 0, 0.65, 3, 4.8)),
      b = pulse(u, 3, 5.8, 8, 10),
      p = V(...perches[i % 4]).lerp(V(2.12 + 0.17 * i, 3.91, -5.27), b);
    q.position.copy(p);
    q.position.x += f * (6 * cos(t * 0.87 + i) - 4);
    q.position.y += 1.67 * sin(pi * b) + f * 6.7;
    q.position.z += f * (4 * sin(t + i) - 4);
    q.rotation.set(b * 0.51 * max(0, sin(t * 4)), i * 2 - 0.41 + t * f * 0.6, 0);
    if (crow) {
      let v = mod(t + 11, 54) / 15;
      q.visible = v < 1;
      q.position.set(46 * v - 23, 11.1 + sin(t), 1 - 7 * v);
      q.rotation.set(0, 1.73, 0);
    }
    w.forEach(
      (o, j) =>
        (o.rotation.z =
          (j ? 1 : -1) *
          (crow || f > 0.005 || (b > 0.005 && b < 0.995) ? 0.7 * sin(t * (crow ? 5 : 28)) : -1.96)),
    );
  });
}
// Falling leaves settle on actual surfaces for part of each cycle.
for (let i = 0; i < 293; i++) {
  let storm = i < 119,
    fanLeaf = storm || i % 3 === 0,
    source = fanLeaf
      ? [-0.8, 10, -5.45]
      : pick([
          [-10, 5, 9],
          [-10, 5, 2],
          [10.6, 6, 9.6],
          [10, 6, 1],
        ]),
    x = clamp(source[0] + rand(-3.1, 2.9), -11.83, 11.8),
    z = clamp(source[2] + rand(-1.8, 4), -11.8, 11.8),
    y = z < -4.36 && x > -2.5 ? 3 : 0.048;
  if (abs(x - axis) < 1.48 && z < 2.35 && z > -4.36) y = rise * Math.ceil((2.35 - z) / run) + 0.028;
  let phase = rand(0, 30),
    delay = rand(0, 2.2),
    dur = rand(4.6, 8.3),
    q = fallen(effects, 0, 0, 0, rand(0.12, 0.23), fanLeaf ? "fan" : "maple");
  motions.push((t) => {
    let u = mod(t + (storm ? -12.3 - delay : phase), 30),
      v = clamp(u / dur),
      a = u * 2.7 + phase;
    q.visible = u < 25;
    q.scale.setScalar(min(1, u * 2, (25 - u) * 2));
    q.position.set(
      x + (1 - v) * ((storm ? 2.1 : 0) + 0.65 * sin(a)),
      lerp(source[1], y, v) + 0.19 * sin(a) * (1 - v),
      z + (1 - v) * (0.64 * cos(a) - 1),
    );
    q.rotation.set(
      -pi / 2 + (1 - v) * (fanLeaf ? 0.9 * cos(a) : a * 1.6),
      phase + (fanLeaf ? 0.5 * sin(a) : u * 2.7) * (1 - ease(v, 0.91, 1)),
      (1 - v) * 0.56 * sin(a),
    );
  });
}
for (let i = 0; i < 11; i++) {
  let q = fallen(effects, 0, 0.125, 0, 0.19, i % 2 ? "maple" : "fan");
  motions.push((t) => {
    let z = mod(t * 0.48 + i * 1.02, 11.2) - 4.19;
    q.position.set(streamX(z) + 0.18 * sin(t + i), 0.123, z);
    q.rotation.y = 0.4 * t + i;
    q.visible = z < 6.8;
  });
}
for (let [x, z, a, d] of [
  [-1.65, 10.7, 6, 11],
  [1.41, 9.86, 4, 9],
  [-2.03, 6.13, 24, 90],
  [-5.61, 6.13, 35, 90],
]) {
  let q = fallen(effects, 0, 0, 0, 0.21);
  if (d === 90 && x > -4) ripple(x, 0.116, z, a, d, 0.4);
  motions.push((t) => {
    let u = mod(t - a + 3, d) - 3,
      v = clamp(-u / 3);
    q.visible = u < d - 3.15;
    q.position.set(x + v * sin(u * 4) * 0.41, (x < -4 ? 0.043 : 0.124) + 3.4 * v, z + 0.22 * v * cos(u * 3));
    q.rotation.x = -pi / 2 + v * 4 * u;
    q.rotation.y = t * 0.29;
  });
}
