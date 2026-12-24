const hill = 2.97,
  floorY = 1.26,
  axis = 7.33,
  pondX = 0.12,
  pondZ = 9.38,
  radius = 4.28,
  cutAngle = Math.asin((12 - pondZ) / radius),
  sliceA = -0.64,
  sliceB = -0.12;
const polar = (r, a) => [pondX + r * cos(a), pondZ + r * sin(a)],
  streamX = (z) => 1.46 - 0.29 * z + 0.32 * sin(z * 1.29),
  streamWidth = (z) => 0.48 + 0.08 * sin(2.44 * z) + 0.24 * ease(z, 4, 5.5);
const upperL = -pi / 2 - 0.12,
  upperR = -pi / 2 + 0.22;
function arc(r, a, b, n = 65) {
  return circle(pondX, pondZ, r, n, a, b);
}
function shoreLine(s) {
  return Array.from({ length: 82 }, (_, i) => {
    let z = lerp(-4.35, 5.36, i / 81);
    return [streamX(z) + s * streamWidth(z), z];
  });
}
const edgeR = shoreLine(1),
  edgeL = shoreLine(-1);
function groundPath(r) {
  let expanded = arc(r, cutAngle, upperR).map(([x, z]) => [x + 0.91 * pulse(z, 6.46, 6.94, 9.93, 10.52), z]);
  return [
    [-12, -12],
    [12, -12],
    [12, 12],
    ...expanded,
    ...edgeR.slice(0, -3).reverse(),
    ...edgeL.slice(0, -3),
    ...arc(r, upperL, pi - cutAngle - tau),
    [-12, 12],
  ];
}
const soil = [stoneTex("#61453b"), stoneTex("#8f573b"), stoneTex("#af7147"), stoneTex("#69432c")];
box(world, 0, -2.58, 0, 24.05, 0.18, 24.05, cedar, true);
box(world, 0, -2.702, 0, 23.94, 0.07, 23.94, brass, true);
box(world, 0, -2.84, 0, 23.84, 0.21, 23.84, ink, true);
box(world, 0, -2.36, 0, 24, 0.27, 24, soil[0]);
for (let [y, h, m] of [
  [-2.23, 0.53, soil[0]],
  [-1.7, 0.71, soil[1]],
  [-0.99, 0.69, soil[2]],
  [-0.3, 0.23, soil[3]],
])
  slab(world, groundPath(radius + 0.03), y, h, m);
const turf = new T.MeshStandardMaterial({ color: 0x9fba4d, roughness: 1, side: T.DoubleSide });
turf.userData.moss = true;
slab(world, groundPath(radius + 0.025), -0.07, 0.07, turf);
for (let side = 0; side < 4; side++) {
  let g = group(world);
  g.rotation.y = (side * pi) / 2;
  for (let i = 0; i < 320; i++) {
    let x = rand(-11.94, 11.94),
      y = rand(-2.4, -0.17);
    if (!side && abs(x - pondX) < 3.44) continue;
    let r = rand(0.016, 0.09) * (y < -1.68 ? 2.2 : 1);
    ell(
      g,
      x,
      y,
      11.996,
      r * 1.22,
      r * 0.66,
      0.024,
      pick([0x4e3b3b, 0xb18a62, 0xc5a37e, 0x806a5e]),
      0,
    ).rotation.z = rand(-0.42, 0.42);
  }
  for (let i = 0; i < 140; i++) {
    let x = rand(-11.98, 11.98);
    if (!side && abs(x - pondX) < 3.42) continue;
    let r = rand(0.03, 0.13);
    ell(g, x, -0.041, 11.97, r * 1.6, r * 0.62, 0.069, pick([moss, 0x71892f, 0xb7bb42]), 0);
  }
  for (let i = 0; i < 5; i++) {
    let x = rand(-11, 11);
    if (!side && abs(x) < 4.5) continue;
    let q = group(g, x, rand(-1.72, -0.38), 12.017);
    q.rotation.z = rand(-1, 1);
    if (i % 2) {
      ring(q, 0, 0, 0, 0.094, 0.026, bronze);
      box(q, 0, 0, 0, 0.124, 0.13, 0.015, brass);
      box(q, 0, 0, 0.014, 0.048, 0.048, 0.01, bark);
    } else {
      mesh(
        q,
        geometry(
          [
            [-0.19, 0, 0],
            [0.12, -0.12, 0],
            [0.18, 0.17, 0],
            [-0.03, 0.09, 0],
          ],
          [0, 1, 2, 0, 2, 3],
        ),
        clay,
      );
      rod(q, [-0.13, 0.016, 0.01], [0.13, 0.107, 0.01], 0.012, cream);
    }
  }
}
for (let [x, z, a] of [
  [-10, 12, 0],
  [10.3, 12, 0],
  [-0.77, -12, pi],
  [-12, -4, -pi / 2],
  [12, -9, pi / 2],
]) {
  let g = group(world, x, 0, z);
  g.rotation.y = a;
  for (let i = 0; i < 5; i++) {
    let d = (i - 2) * 0.64;
    branch(
      g,
      [
        [0, -0.04, 0.018],
        [d * 0.31, -0.49, 0.02],
        [d * 0.8, -1.09, 0.01],
        [d * 0.77, -1.46, 0.01],
        [d * 1.4, -2.14, 0.01],
      ],
      0.075,
      bark,
      0.009,
    );
    branch(
      g,
      [
        [d * 0.8, -1.09, 0.012],
        [d * 0.8 + 0.22, -1.22, 0.014],
        [d * 0.8 + 0.41, -1.61, 0.02],
      ],
      0.034,
      bark,
      0.005,
    );
  }
}
function flagstone(p, x, y, z, w, d, c = granite, h = 0.078) {
  let pts = [
    [-0.47, -0.36],
    [-0.33, -0.49],
    [0.37, -0.48],
    [0.5, -0.24],
    [0.47, 0.35],
    [0.28, 0.49],
    [-0.32, 0.47],
    [-0.5, 0.22],
  ].map(([u, v]) => [x + w * (u + rand(-0.035, 0.035)), z + d * (v + rand(-0.035, 0.035))]);
  return slab(p, pts, y, h, c, [], 0.009);
}
function pathStones(pts, w = 0.84) {
  for (let i = 0; i < pts.length; i++) {
    let [x, z] = pts[i];
    flagstone(world, x, 0.001, z, w * rand(0.88, 1.16), w * rand(0.69, 0.98), i % 3 ? granite : stone);
  }
}
box(world, 4.75, 1.42, -8.18, 14.5, 2.86, 7.64, basalt);
box(world, 4.75, 2.89, -8.18, 14.5, 0.16, 7.64, turf);
function masonry(x, z, len, a) {
  let g = group(world, x, 0, z);
  g.rotation.y = a;
  for (let j = 0; j < 6; j++) {
    let l = -len / 2;
    while (l < len / 2 - 0.01) {
      let w = min(len / 2 - l, rand(0.72, 1.36) * (l === -len / 2 && j % 2 ? 0.58 : 1));
      if (w > 0.05) {
        let o = box(
          g,
          l + w / 2,
          0.244 + j * 0.488,
          0.025,
          w - 0.014,
          0.471,
          0.146,
          pick([0x77717a, 0x8e8081, 0x999087, 0x686572, 0x837a76]),
          true,
        );
        o.rotation.z = rand(-0.014, 0.014);
        if (rand() < 0.59) ell(g, l + w * 0.45, 0.469 + j * 0.488, 0.094, w * 0.32, 0.049, 0.07, 0x78853a, 0);
        if (rand() < 0.14) fern(g, l + w * 0.5, 0.47 + j * 0.488, 0.1, 0.24);
      }
      l += w;
    }
  }
  for (let i = 0; i < len * 5; i++)
    ell(
      g,
      rand(-len / 2, len / 2),
      2.94,
      0.034,
      rand(0.08, 0.26),
      rand(0.04, 0.121),
      0.124,
      pick([moss, 0x718336]),
      0,
    );
}
masonry(4.75, -4.36, 14.5, 0);
masonry(-2.5, -8.18, 7.64, -pi / 2);
masonry(12, -8.18, 7.64, pi / 2);
masonry(4.75, -12, 14.5, pi);
const stairFront = 2.35,
  stairBack = -4.3,
  steps = 17,
  run = (stairFront - stairBack) / steps,
  rise = hill / steps;
box(world, axis, 0.002, 7.15, 3.55, 0.03, 9.7, sand);
for (let j = 0; j < 14; j++)
  for (let i = 0; i < 3; i++)
    box(
      world,
      axis + (i - 1) * 0.85,
      0.041,
      11.64 - j * 0.69,
      0.837,
      0.073,
      0.671,
      j % 4 ? granite : 0xc1b29d,
      true,
    );
for (let i = 0; i < steps; i++) {
  let z = stairFront - (i + 0.5) * run,
    y = (i + 1) * rise;
  for (let j = -1; j <= 1; j++)
    box(
      world,
      axis + j * 0.92,
      (y - (j === 0 ? 0.014 : 0)) / 2,
      z,
      0.91,
      y - (j === 0 ? 0.014 : 0),
      run - 0.005,
      granite,
      true,
    );
  for (let s of [-1, 1]) {
    box(world, axis + s * 1.51, y / 2 + 0.075, z, 0.26, y + 0.15, run, basalt, true);
    ell(world, axis + s * 1.38, y + 0.023, z, 0.1, 0.045, 0.16, moss, 0);
  }
  for (let j = 0; j < 6; j++)
    fallen(
      world,
      axis + pick([-1, 1]) * rand(0.46, 1.31),
      y + 0.023,
      z + rand(-0.14, 0.14),
      rand(0.09, 0.23),
      pick(["maple", "fan"]),
    );
}
for (let j = 0; j < 4; j++)
  for (let i = -1; i <= 1; i++)
    box(world, axis + i * 0.91, hill + 0.024, -4.66 - j * 0.66, 0.894, 0.056, 0.647, granite, true);
for (let i = 0; i < 6; i++) {
  box(world, -8.04, 0.047, 11.56 - i * 0.87, 1.61, 0.1, 0.838, granite, true);
  if (i % 2 === 0) box(world, -8.02, 0.101, 11.56 - i * 0.87, 0.015, 0.003, 0.83, grey);
}
pathStones(
  [
    [-8, 6.29],
    [-7.78, 5.43],
    [-7.9, 4.65],
    [-7.61, 3.85],
    [-7.62, 3.09],
    [-7.59, 2.37],
  ],
  1.02,
);
for (let i = 0; i < 9; i++)
  flagstone(world, -6.8 + i * 0.78, 0.01, 2.83 + 0.14 * sin(i * 1.7), 0.79, 0.85, i % 2 ? stone : granite);
for (let i = 0; i < 5; i++)
  flagstone(world, 2.82 + i * 0.725, 0.01, 2.82 + 0.15 * cos(i * 2), 0.73, 0.79, granite);
for (let i = 0; i < 180; i++) {
  let x = axis + pick([-1, 1]) * rand(1.33, 1.76);
  ell(world, x, 0.029, rand(2.5, 11.95), 0.046, 0.019, 0.034, pick([grey, stone, cream]), 0);
}
for (let [x, z, w, d] of [
  [-10.9, 4, 1, 1.6],
  [-3.16, -1.4, 1.13, 2.29],
  [4.55, -1, 0.78, 2.2],
  [10.7, 2.5, 1.2, 2],
  [10.52, 8.45, 1.22, 1.8],
  [-1.71, -1.25, 1.14, 1.17],
  [-10.77, 8.1, 1, 0.94],
  [-3.64, 4.33, 0.74, 0.48],
  [4.66, 5.92, 0.59, 1.14],
]) {
  ell(world, x, -0.035, z, w, 0.19, d, turf, 2);
  for (let i = 0; i < 39; i++) {
    let a = rand(0, tau),
      r = rand(0.44, 1.14);
    tuft(
      world,
      x + w * r * cos(a),
      0.06,
      z + d * r * sin(a),
      rand(0.055, 0.15),
      pick([0x9caf39, 0x749435, 0xc9bf4c]),
      4,
    );
  }
}
for (let [x, z] of [
  [-10.62, 4.32],
  [-3.16, 0.12],
  [10.1, 3.3],
  [4.15, -2.1],
  [-1.8, -1.05],
])
  for (let j = 0; j < 6; j++) {
    let a = x + rand(-0.34, 0.34),
      b = z + rand(-0.23, 0.23),
      h = rand(0.09, 0.26);
    cyl(world, a, h / 2 + 0.11, b, 0.027, h, cream);
    ell(world, a, h + 0.11, b, h * 0.49, h * 0.32, h * 0.49, j % 2 ? red : orange, 2);
  }
ginkgo();
bambooGrove();
persimmon();
for (let i = 0; i < 14; i++) cedarTree(-1.87 + i * 0.994, rand(-11.65, -11.12), rand(4.8, 7.55));
maple(-10.69, 0, 9.31, 1.06, "maple", 1.5);
maple(-11.48, 0, 2.75, 0.63, "fire");
maple(10.66, 0, 9.92, 1.12, "maple");
maple(10.85, 0, 2.59, 1.11, "fire");
maple(4.76, 0, -2.85, 0.91, "maple");
maple(-3.08, 0, -2.68, 0.67, "maple");
pineTree(world, -3.94, 0, 5.48, 0.95, 1);
for (let i = 0; i < 175; i++) {
  let x = rand(-2.33, 1.83),
    z = rand(-7.82, -4.38);
  fallen(world, x, hill + 0.023, z, rand(0.08, 0.26), "fan");
}
for (let i = 0; i < 92; i++) {
  let x = rand(-2.27, 1.08),
    z = rand(-4.11, -1.84);
  fallen(world, x, 0.029, z, rand(0.1, 0.23), "fan");
}
for (let s of [-1, 1])
  for (let i = 0; i < 39; i++) {
    let x = axis + s * rand(1.78, 2.37),
      z = rand(-4.12, 2.34);
    lily(world, x, 0, z, rand(0.59, 1.14));
  }
