// Curved eaves, exposed rafters and rope ornaments.
function sacred(p, x, y, z, len, sag = 0.21, rad = 0.092) {
  const at = (u) => [x + len * (u - 0.5), y - sag * 4 * u * (1 - u), z];
  let pts = Array.from({ length: 42 }, (_, i) => at(i / 41));
  tube(p, pts, rad, 0xd39d4d, 54);
  for (let k = 0; k < 2; k++) {
    let v = [];
    for (let i = 0; i <= 170; i++) {
      let u = i / 170,
        a = (u * tau * len) / (rad * 3.3) + k * pi,
        q = at(u);
      q[1] += rad * 0.87 * cos(a);
      q[2] += rad * 0.87 * sin(a);
      v.push(q);
    }
    tube(p, v, rad * 0.21, k ? 0xa3763c : 0xffcf76, 190, 4);
  }
  for (let i = 0; i < 7; i++) {
    let u = (i + 0.5) / 7,
      q = at(u),
      g = sway(p, ...q, 0.36, i);
    if (i % 2) {
      cyl(g, 0, -rad * 2.6, 0, rad * 0.85, rad * 4.1, 0xe8b959, rad * 0.37, 10);
      ring(g, 0, -rad * 1.65, 0, rad * 0.54, rad * 0.13, wood, "y", 12);
    } else {
      for (let j = 0; j < 4; j++) {
        let o = box(
          g,
          (j % 2) * rad * 0.85,
          -rad * (1 + j * 1.08),
          0.012 * j,
          rad * 1.27,
          rad * 1.62,
          0.011,
          white,
        );
        o.rotation.z = (j % 2 ? 1 : -1) * 0.47;
      }
    }
  }
}
function gate(p, x, y, z, s = 1, main = false) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  for (let k of [-1, 1]) {
    let a = k * 1.77;
    rod(g, [a, 0, 0], [a * 0.924, 4.59, 0], 0.178, red, 0.151, 18);
    cyl(g, a, 0.47, 0, 0.19, 0.94, ink, 0.185, 18, true);
    cyl(g, a, 0.075, 0, 0.265, 0.15, granite, 0.24, 12);
    cyl(g, a, 0.946, 0, 0.19, 0.037, brass);
    cyl(g, k * 1.64, 4.45, 0, 0.214, 0.115, ink);
    shadow(g, a, 0.098, 0, 1.1, 0.94);
  }
  box(g, 0, 3.71, 0, 4.51, 0.218, 0.225, red, true);
  box(g, 0, 4.12, 0, 0.247, 0.72, 0.16, vermilion, true);
  for (let i = 0; i < 24; i++) {
    let u = i / 24,
      v = (i + 1) / 24,
      a = lerp(-2.73, 2.73, u),
      b = lerp(-2.73, 2.73, v),
      h = (x) => 0.208 * pow(x / 2.73, 4);
    for (let [dy, th, d, c] of [
      [0, 0.24, 0.41, red],
      [0.18, 0.144, 0.49, ink],
      [0.28, 0.039, 0.51, slate],
    ]) {
      let o = box(g, (a + b) / 2, 4.64 + dy + (h(a) + h(b)) / 2, 0, b - a + 0.012, th, d, c);
      o.rotation.z = atan2(h(b) - h(a), b - a);
    }
  }
  if (main) {
    sacred(g, 0, 3.57, 0, 3.2, 0.24, 0.086);
    box(g, 0, 4.09, 0.185, 0.55, 0.84, 0.1, brass, true);
    label(g, 0, 4.09, 0.24, 0.48, 0.78, "星見宮", "#183044", "#ffdf89", true);
    for (let i = 0; i < 55; i++) {
      let x = pick([-1, 1]) * rand(1.64, 1.76);
      ell(g, x, rand(1.02, 3.5), 0.158, 0.012, rand(0.009, 0.061), 0.009, 0xb2351d, 0);
    }
  }
  return g;
}
function curvedRoof(p, x, y, z, w, d, h, col = slate, ornate = false) {
  let g = group(p, x, y, z),
    lift = w * 0.065,
    arch = (x) => lift * pow(abs((2 * x) / w), 3.4),
    height = (x, u) => arch(x) + h * pow(1 - u, 1.48) + 0.115 * u;
  for (let s of [-1, 1]) {
    let v = [],
      idx = [],
      N = 32,
      K = 9;
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= K; j++) {
        let x = w * (i / N - 0.5),
          u = j / K;
        v.push([x, height(x, u), s * d * 0.5 * u]);
        if (i && j) {
          let a = i * (K + 1) + j;
          idx.push(a - K - 2, a - 1, a, a - K - 2, a, a - K - 1);
        }
      }
    mesh(g, geometry(v, idx), col);
    for (let i = 0; i <= N; i++) {
      let x = w * (i / N - 0.5),
        pts = [];
      for (let j = 0; j <= K; j++) pts.push([x, height(x, j / K) + 0.023, (s * d * 0.5 * j) / K]);
      tube(g, pts, 0.028, col === slate ? 0x576076 : 0x467473, 11, 5);
      if (i % 2 === 0)
        tube(
          g,
          pts.map(([x, y, z]) => [x, y - 0.132, z]),
          0.044,
          cedar,
          10,
          4,
        );
      cyl(g, x, height(x, 1), s * (d / 2 + 0.014), 0.043, 0.067, col, 0.043, 8).rotation.x = pi / 2;
    }
    for (let j = 1; j < 7; j++) {
      let u = j / 7;
      let pts = Array.from({ length: 19 }, (_, i) => {
        let x = w * (i / 18 - 0.5);
        return [x, height(x, u) + 0.01, s * d * 0.5 * u];
      });
      tube(g, pts, 0.012, ink, 20, 4);
    }
    for (let [dy, r, c] of [
      [-0.12, 0.105, cedar],
      [-0.024, 0.048, ornate ? brass : oak],
      [0.056, 0.046, col],
    ])
      tube(
        g,
        Array.from({ length: 25 }, (_, i) => {
          let x = w * (i / 24 - 0.5);
          return [x, height(x, 1) + dy, (s * d) / 2];
        }),
        r,
        c,
        26,
        6,
      );
    for (let k of [-1, 1]) {
      let x = (k * w) / 2;
      tube(
        g,
        Array.from({ length: 11 }, (_, j) => [x, height(x, j / 10) - 0.05, s * d * 0.05 * j]),
        0.09,
        cedar,
        13,
      );
      tube(
        g,
        Array.from({ length: 11 }, (_, j) => [x, height(x, j / 10) + 0.038, s * d * 0.05 * j]),
        0.036,
        ornate ? brass : col,
        13,
      );
    }
  }
  tube(
    g,
    Array.from({ length: 21 }, (_, i) => {
      let x = w * (i / 20 - 0.5);
      return [x, h + 0.078 + arch(x), 0];
    }),
    0.107,
    col,
    24,
  );
  for (let s of [-1, 1]) {
    let x = s * (w * 0.5 - 0.28);
    ell(g, s * w * 0.5, h + lift + 0.075, 0, 0.117, 0.15, 0.12, brass, 2);
    if (ornate)
      for (let k of [-1, 1]) {
        rod(g, [x, h - 0.22, -k * 0.31], [x, h + 1.15, k * 0.73], 0.069, oak, 0.084, 4);
        rod(g, [x, h + 1.03, k * 0.64], [x, h + 1.17, k * 0.75], 0.089, brass, 0.09, 4);
      }
  }
  if (ornate)
    for (let i = -2; i <= 2; i++)
      rod(g, [i * 0.62, h + 0.19, -0.31], [i * 0.62, h + 0.19, 0.31], 0.092, brass);
  return g;
}
function stoneLamp(p, x, y, z, s = 1, round = false) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  shadow(g, 0, 0.015, 0, 1.23, 1.13);
  let n = round ? 12 : 4;
  cyl(g, 0, 0.1, 0, 0.39, 0.2, granite, 0.33, 8);
  cyl(g, 0, 0.51, 0, 0.145, 0.71, granite, 0.133, 9);
  cyl(g, 0, 0.91, 0, 0.19, 0.14, granite, 0.36, n);
  cyl(g, 0, 1.19, 0, 0.196, 0.4, glow, 0.196, n);
  for (let i = 0; i < n; i++) {
    let a = (tau * i) / n;
    rod(g, [0.213 * cos(a), 1, 0.213 * sin(a)], [0.213 * cos(a), 1.39, 0.213 * sin(a)], 0.032, basalt);
  }
  cyl(g, 0, 1.49, 0, 0.456, 0.25, granite, 0.118, n, true);
  cyl(g, 0, 1.62, 0, 0.146, 0.063, granite, 0.112, 8);
  ell(g, 0, 1.73, 0, 0.091, 0.148, 0.091, granite, 2);
  for (let i = 0; i < 6; i++) {
    let a = rand(0, tau);
    ell(g, 0.2 * cos(a), 1.56, 0.2 * sin(a), 0.116, 0.036, 0.077, moss, 0);
    fallen(g, 0.17 * cos(a), 1.586, 0.17 * sin(a), 0.15);
  }
  halo(g, 0, 1.22, 0.177, 0.92, 0xffb54a, 0.35);
  return g;
}
function lattice(p, x, y, z, w, h, c = cedar, m = glass, n = 6, k = 4) {
  let g = group(p, x, y, z);
  box(g, 0, 0, 0, w, h, 0.022, m);
  for (let i = 0; i <= n; i++)
    box(g, w * (i / n - 0.5), 0, 0, i === 0 || i === n ? 0.055 : 0.024, h, 0.055, c);
  for (let i = 0; i <= k; i++)
    box(g, 0, h * (i / k - 0.5), 0, w, i === 0 || i === k ? 0.056 : 0.023, 0.061, c);
  return g;
}
function ladle(p, x, y, z, s = 1) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  cyl(g, 0, 0, 0, 0.09, 0.103, oak, 0.098);
  cyl(g, 0, 0.053, 0, 0.08, 0.007, cedar);
  rod(g, [0, 0, 0.045], [0, 0.015, 0.54], 0.016, bamboo);
  return g;
}
gate(world, axis, 0.075, 9.28, 1.12, true);
box(world, 10.07, 0.15, 8.11, 0.69, 0.3, 0.67, basalt, true);
box(world, 10.07, 1.21, 8.11, 0.46, 2, 0.46, granite, true);
label(world, 10.07, 1.35, 8.345, 0.3, 1.38, "星見神社", "#aaa492", "#443738", true);
for (let i of [0, 5, 10, 15])
  for (let s of [-1, 1]) {
    let z = stairFront - (i + 0.5) * run,
      x = axis + s * 1.91,
      y = (i + 1) * rise;
    box(world, x, y * 0.5, z, 0.64, y, 0.71, basalt, true);
    stoneLamp(world, x, y, z, 0.91);
  }
for (let s of [-1, 1]) cyl(world, axis + s * 2.25, 3.2, -0.88, 0.054, 6.4, cedar, 0.044);
tube(
  world,
  [
    [axis - 2.25, 6.39, -0.88],
    [axis, 5.92, -0.88],
    [axis + 2.25, 6.39, -0.88],
  ],
  0.014,
  ink,
);
for (let i = -4; i <= 4; i++) {
  let x = axis + i * 0.45,
    g = sway(world, x, 5.92 + 0.47 * pow((i * 0.45) / 2.25, 2), -0.88, 0.32, i);
  rod(g, [0, 0, 0], [0, -0.16, 0], 0.009, ink);
  lantern(g, 0, -0.35, 0, 0.65, i % 2 ? cream : red);
}
let shrine = group(world, axis, hill, -8.43);
box(shrine, 0, 0.22, 0, 4.06, 0.44, 3.52, basalt, true);
box(shrine, 0, 0.51, 0, 4.61, 0.16, 4.2, timber, true);
for (let j = 0; j < 3; j++)
  box(shrine, 0, 0.095 * (j + 1), 2.67 - j * 0.23, 2.66, 0.19 * (j + 1), 0.25, plank, true);
box(shrine, 0, 1.82, -1.49, 3.75, 2.56, 0.14, cedar, true);
for (let k of [-1, 1]) {
  box(shrine, k * 1.84, 1.82, 0, 0.13, 2.56, 3, cream, true);
  for (let z of [-1.53, 0, 1.51]) box(shrine, k * 1.91, 1.89, z, 0.19, 2.67, 0.19, red, true);
  for (let j = 0; j < 5; j++) box(shrine, k * 1.92, 0.81 + j * 0.11, 0, 0.085, 0.084, 3, red);
  lattice(shrine, k * 1.47, 1.75, 1.54, 0.92, 2.25, vermilion, darkWood, 6, 7);
  lattice(shrine, k * 1.15, 1.73, 1.62, 0.51, 2.21, oak, glass, 4, 8);
  for (let z of [-1.8, -0.9, 0, 0.9, 1.8]) {
    box(shrine, k * 2.18, 0.91, z, 0.065, 0.65, 0.065, red);
    box(shrine, k * 2.18, 1.21, z, 0.105, 0.045, 3.86, red);
  }
  box(shrine, k * 1.76, 1.91, 1.98, 0.182, 2.71, 0.18, red, true);
  for (let y of [0.68, 2.83, 3.04]) box(shrine, k * 1.76, y, 1.98, 0.224, 0.11, 0.224, bronze, true);
  for (let j = 0; j < 3; j++)
    box(
      shrine,
      k * 1.76,
      2.94 + j * 0.123,
      1.98,
      0.39 + j * 0.21,
      0.11,
      0.39 + j * 0.13,
      j % 2 ? cream : red,
      true,
    );
}
for (let z of [-1.59, 1.55, 1.98]) box(shrine, 0, 3.18, z, 4.82, 0.23, 0.24, red, true);
for (let i = -7; i <= 7; i++) box(shrine, i * 0.301, 3.34, 0, 0.079, 0.12, 4.07, cream);
curvedRoof(shrine, 0, 3.46, 0, 5.33, 4.91, 1.27, 0x285655, true);
box(shrine, 0, 1.5, -0.76, 2.08, 0.16, 0.67, oak, true);
for (let k of [-1, 1]) box(shrine, k * 0.85, 1.03, -0.76, 0.12, 0.89, 0.46, red);
cyl(shrine, 0, 2.08, -0.68, 0.43, 0.077, 0xb0e2f0, 0.43, 32).rotation.x = pi / 2;
ring(shrine, 0, 2.08, -0.62, 0.43, 0.039, brass);
rod(shrine, [-0.18, 1.58, -0.63], [0.18, 1.58, -0.63], 0.056, brass);
for (let k of [-1, 1]) {
  let x = k * 0.69;
  rod(shrine, [x, 1.57, -0.68], [x, 2.29, -0.68], 0.018, oak);
  for (let j = 0; j < 4; j++)
    box(shrine, x + k * (j % 2 ? 0.13 : 0.045), 2.19 - j * 0.1, -0.65, 0.16, 0.12, 0.018, white).rotation.z =
      k * 0.39;
  ell(shrine, x, 1.62, -0.42, 0.1, 0.081, 0.1, orange);
  lantern(shrine, k * 1.43, 2.48, 1.96, 0.89);
}
sacred(shrine, 0, 2.97, 2.09, 3.52, 0.27, 0.124);
ell(shrine, 0, 2.51, 2.19, 0.18, 0.19, 0.18, brass);
ring(shrine, 0, 2.46, 2.19, 0.176, 0.018, bronze, "y");
for (let j = 0; j < 21; j++)
  cyl(shrine, 0, 2.34 - j * 0.067, 2.2, 0.046, 0.07, [red, cream, teal, gold][j % 4]);
cyl(shrine, 0, 0.89, 2.2, 0.083, 0.22, gold, 0.045);
box(shrine, 0, 0.914, 1.76, 1.24, 0.63, 0.63, timber, true);
for (let j = 0; j < 11; j++) box(shrine, (j - 5) * 0.11, 1.25, 1.76, 0.064, 0.066, 0.64, oak, true);
label(shrine, 0, 0.96, 2.086, 0.56, 0.31, "奉 納", "#67422a", "#ffe298");
add(shrine, new T.PointLight(0xffd18b, 5, 4, 1.6), 0, 2.35, 0.42);
function lion(x, z, s) {
  let g = group(world, x, hill, z);
  g.rotation.y = s * 0.39;
  box(g, 0, 0.28, 0, 0.76, 0.56, 0.79, granite, true);
  box(g, 0, 0.56, 0, 0.89, 0.1, 0.89, basalt, true);
  ell(g, 0, 0.94, -0.085, 0.285, 0.39, 0.31, grey, 2);
  ell(g, 0, 1.35, 0.13, 0.316, 0.28, 0.29, stone, 2);
  for (let k of [-1, 1]) {
    cyl(g, k * 0.15, 0.82, 0.16, 0.089, 0.48, stone);
    ell(g, k * 0.15, 0.65, 0.24, 0.12, 0.071, 0.14, stone);
    cyl(g, k * 0.18, 1.59, 0.1, 0.106, 0.22, grey, 0.014, 6);
    ell(g, k * 0.126, 1.41, 0.393, 0.032, 0.032, 0.023, ink);
    ell(g, k * 0.128, 1.45, 0.39, 0.099, 0.025, 0.042, grey).rotation.z = k * 0.28;
  }
  ell(g, 0, 1.29, 0.39, 0.176, 0.11, 0.11, stone);
  ell(g, 0, 1.35, 0.49, 0.065, 0.039, 0.027, ink);
  box(g, 0, 1.23, 0.473, 0.18, s > 0 ? 0.062 : 0.012, 0.021, ink);
  for (let i = 0; i < 13; i++) {
    let a = (i * tau) / 13;
    ring(g, 0.288 * cos(a), 1.36 + 0.26 * sin(a), 0.17, 0.066, 0.042, grey, "z", 10);
  }
  tube(
    g,
    [
      [0, 0.85, -0.28],
      [0.1, 1.27, -0.41],
      [0.18, 1.3, -0.26],
    ],
    0.076,
    grey,
  );
  ring(g, 0, 1.13, 0.086, 0.249, 0.044, vermilion, "y");
  ell(g, 0.27, 0.619, 0.25, 0.13, 0.048, 0.17, moss, 0);
}
lion(5.56, -5.29, 1);
lion(9.14, -5.29, -1);
function ema(x, z) {
  let g = group(world, x, hill, z);
  g.rotation.y = 0.26;
  for (let k of [-1, 1]) box(g, k * 0.76, 0.92, 0, 0.09, 1.84, 0.09, cedar);
  curvedRoof(g, 0, 1.78, 0, 1.97, 0.64, 0.23);
  for (let j = 0; j < 3; j++) {
    box(g, 0, 1.56 - j * 0.42, 0, 1.57, 0.045, 0.05, oak);
    for (let i = 0; i < 5; i++) {
      let q = sway(g, (i - 2) * 0.29, 1.55 - j * 0.42, 0.072, 0.28, i + j);
      ring(q, 0, -0.046, 0, 0.054, 0.007, red);
      box(q, 0, -0.209, 0, 0.26, 0.18, 0.033, oak, true);
      let o = box(q, 0, -0.115, 0, 0.18, 0.18, 0.029, oak);
      o.rotation.z = pi / 4;
      label(
        q,
        0,
        -0.201,
        0.019,
        0.24,
        0.163,
        pick(["★", "願", "福", "月", "☆", "春", "幸"]),
        "#efc17c",
        pick(["#b13521", "#253662"]),
      );
    }
  }
}
ema(4.61, -6.37);
const ties = group(world, 9.65, 0, -5.46);
ties.rotation.y = -pi / 2;
const tieFrame = group(ties, -10.735, 0, 4.68);
for (let i = 0; i < 2; i++) cyl(tieFrame, 9.94 + i * 1.59, hill + 0.8, -4.68, 0.044, 1.6, wood);
for (let j = 0; j < 3; j++) {
  rod(tieFrame, [9.94, hill + 0.68 + j * 0.37, -4.68], [11.53, hill + 0.68 + j * 0.37, -4.68], 0.013, wood);
  for (let i = 0; i < 10; i++) {
    let q = sway(tieFrame, 10.03 + i * 0.154, hill + 0.68 + j * 0.37, -4.68, 0.2, i * 0.74);
    for (let k of [-1, 1]) box(q, k * 0.026, -0.03, 0, 0.05, 0.18, 0.015, white).rotation.z = k * 0.36;
    box(q, 0, 0, 0, 0.074, 0.047, 0.046, cream);
  }
}
for (let i = 0; i < 3; i++)
  for (let j = 0; j < 3; j++) {
    let x = 3.18 + i * 0.61,
      y = hill + 0.32 + j * 0.62,
      z = -8.57;
    cyl(world, x, y, z, 0.29, 0.59, cream, 0.29, 20);
    for (let k of [-1, 1]) ring(world, x, y + k * 0.221, z, 0.29, 0.018, wood, "y");
    label(
      world,
      x,
      y,
      z + 0.29,
      0.39,
      0.33,
      ["月桂", "白菊", "星泉"][i],
      "#fff1c7",
      j % 2 ? "#c43621" : "#223453",
    );
  }
let basin = group(world, 2.41, hill, -5.63);
for (let x of [-1, 1])
  for (let z of [-0.89, 0.89]) {
    box(basin, x, 1.04, z, 0.12, 2.08, 0.12, timber, true);
    box(basin, x, 0.14, z, 0.21, 0.28, 0.21, basalt);
  }
curvedRoof(basin, 0, 2.13, 0, 2.74, 2.26, 0.67, slate);
box(basin, 0, 0.47, 0, 1.63, 0.82, 1.15, granite, true);
box(basin, 0, 0.894, 0, 1.46, 0.025, 0.96, 0x369ca3);
for (let i = 0; i < 19; i++)
  flower(basin, rand(-0.66, 0.66), 0.915, rand(-0.4, 0.14), 0.088, pick([2, 4, 5]), pick(flowerColors));
for (let i = 0; i < 4; i++) ladle(basin, -0.59 + i * 0.24, 0.971, 0.18, 0.83);
for (let z of [0.24, 0.49]) rod(basin, [-0.74, 0.93, z], [0.34, 0.93, z], 0.022, bamboo);
rod(basin, [0.5, 0.89, -0.48], [0.5, 1.45, -0.48], 0.058, bamboo);
rod(basin, [0.5, 1.45, -0.48], [0.5, 1.38, -0.06], 0.062, bamboo);
tube(
  basin,
  [
    [0.5, 1.38, -0.06],
    [0.5, 1.29, 0.02],
    [0.5, 0.91, 0.073],
  ],
  0.019,
  starLight,
);
box(basin, 0.48, 0.85, 0.94, 0.32, 0.08, 0.88, granite);
box(basin, 0.48, 0.9, 0.94, 0.21, 0.019, 0.88, 0x52bbc5);
function smallShrine(p, x, y, z, s) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  box(g, 0, 0.17, 0, 1.06, 0.34, 0.92, granite, true);
  box(g, 0, 0.84, 0, 0.89, 1.01, 0.76, red, true);
  box(g, 0, 0.84, 0.39, 0.57, 0.77, 0.025, cedar, true);
  curvedRoof(g, 0, 1.37, 0, 1.41, 1.19, 0.49, slate);
  sacred(g, 0, 1.23, 0.48, 0.92, 0.06, 0.036);
  cyl(g, 0, 0.64, 0.45, 0.11, 0.16, brass);
  return g;
}
smallShrine(world, -1.71, hill, -4.82, 0.61);
sacred(world, -0.79, hill + 1.49, -4.91, 1.51, 0.18, 0.092);
ring(world, -0.86, hill + 1.45, -5.51, 0.656, 0.091, 0xd9a754, "y");
smallShrine(world, 10.81, hill, -10.32, 1.17);
for (let i = 0; i < 5; i++) {
  let z = -6.27 - i * 0.72;
  gate(world, 10.86, hill, z, 0.377);
  box(world, 10.86, hill + 0.025, z, 1.09, 0.053, 0.7, granite);
  for (let k of [-1, 1]) {
    let x = 10.86 + k * 0.91;
    cyl(world, x, hill + 0.83, z, 0.019, 1.66, oak);
    let q = sway(world, x, hill + 1.57, z, 0.13, i);
    q.rotation.y = -k * 0.85;
    box(q, 0, -0.39, 0, 0.24, 0.79, 0.014, red);
    label(q, 0, -0.38, 0.01, 0.194, 0.67, "奉納稲荷", "#d63019", "#fff6dd", true);
  }
}
for (let j = 0; j < 3; j++)
  box(world, 10.81, hill + 0.07 * (j + 1), -9.33 - j * 0.19, 1.46, 0.14 * (j + 1), 0.2, basalt);
for (let i = 0; i < 4; i++) flagstone(world, 8.05 + i * 0.72, hill, 0.0 - 5.92, 0.75, 0.55);
