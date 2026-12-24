// From the stream to the gate.
let bridge = group(world, 0.81, 0, 2.84),
  arch = (x) => 0.145 + 0.32 * (1 - (x / 1.77) ** 2);
for (let i = 0; i < 21; i++) {
  let x = (i - 10) * 0.165;
  box(bridge, x, arch(x), 0, 0.163, 0.092, 1.21, i % 3 ? oak : wood, true).rotation.z = -0.205 * x;
}
for (let s of [-1, 1]) {
  for (let y of [0, 0.39, 0.59])
    tube(
      bridge,
      Array.from({ length: 9 }, (_, i) => [(i - 4) * 0.43, arch((i - 4) * 0.43) + y, s * 0.6]),
      y === 0.39 ? 0.024 : 0.055,
      red,
      24,
    );
  for (let i = -4; i <= 4; i++) {
    let x = 0.43 * i,
      h = arch(x);
    box(bridge, x, h + 0.31, s * 0.6, 0.086, 0.7, 0.086, vermilion, true);
    cyl(bridge, x, h + 0.682, s * 0.6, 0.069, 0.057, ink);
    ell(bridge, x, h + 0.734, s * 0.6, 0.046, 0.052, 0.046, gold);
  }
}
for (let i = 0; i < 18; i++) {
  let x = rand(-1.5, 1.5);
  fallen(bridge, x, arch(x) + 0.06, rand(-0.49, 0.49), 0.14);
}
for (let i = 0; i < 18; i++) {
  let x = -1.4 + i * 0.166,
    z = i < 6 ? 4.19 : i < 12 ? 4.52 : 4.85;
  box(world, x, 0.18, z, 0.16, 0.07, 0.66, plank, true);
  if (i % 3 === 0) for (let s of [-1, 1]) cyl(world, x, 0.04, z + s * 0.21, 0.053, 0.39, wood);
}
let deer = group(world, 2.86, 0.02, 0.18);
rock(deer, 0, 0, 0, 0.37, 0.24, 0.41);
for (let z of [-0.15, 0.15]) cyl(deer, 0, 0.37, z, 0.056, 0.74, bamboo);
cyl(deer, 0.58, 0.56, 0, 0.099, 1.12, leaf);
rod(deer, [0.58, 1, 0], [0.18, 0.94, 0], 0.061, bamboo);
let tip = mobile(deer, 0, 0.63, 0);
rod(tip, [0.42, 0, 0], [-0.68, 0, 0], 0.103, bamboo);
rod(tip, [-0.676, 0, 0], [-0.687, 0, 0], 0.079, wood);
for (let x of [-0.42, 0.19]) rod(tip, [x, 0, 0], [x + 0.034, 0, 0], 0.111, leaf);
rod(deer, [0.18, 0.94, 0], [0.18, 0.5, 0], 0.009, starLight);
let pour = mobile(deer);
cyl(pour, 0, -0.5, 0, 0.026, 1, starLight);
motions.push((t) => {
  let u = mod(t, 8),
    a = -0.29 + (0.11 * u) / 8 + 0.97 * pulse(u, 6.9, 7.16, 7.4, 7.83);
  tip.rotation.z = a;
  pour.visible = a > 0.12;
  pour.position.set(-0.68 * cos(a), 0.63 - 0.68 * sin(a), 0);
  pour.scale.y = max(0.02, pour.position.y - 0.079);
});
pot(deer, 0.45, 0, -0.74, 0.48, 0.53, granite);
cyl(deer, 0.45, 0.54, -0.74, 0.426, 0.008, teal);
ladle(deer, 0.49, 0.62, -0.73, 1.12).rotation.y = -1.12;
let rest = table(world, -1.22, 0, -2.73, 2.21, 0.72, 0.51, timber);
box(rest, 0, 0.526, 0, 2.25, 0.038, 0.75, vermilion);
for (let x of [-1.12, 1.12]) box(rest, x, 0.395, 0, 0.034, 0.25, 0.75, red);
parasol(world, -1.93, 0, -3.29, 1.48);
cup(rest, 0.41, 0.55, 0);
cup(rest, -0.42, 0.55, 0.05);
cyl(rest, 0, 0.569, 0, 0.216, 0.035, teal);
for (let j = 0; j < 3; j++) {
  rod(rest, [-0.12, 0.595, j * 0.074 - 0.07], [0.21, 0.595, j * 0.074 - 0.07], 0.007, wood);
  for (let i = 0; i < 3; i++)
    ell(rest, -0.093 + i * 0.075, 0.627, j * 0.074 - 0.07, 0.043, 0.043, 0.043, [moss, cream, rose][i]);
}
let pile = group(world, -2.46, 0.02, -1.84);
ell(pile, 0, 0.038, 0, 0.48, 0.17, 0.42, clay);
for (let i = 0; i < 110; i++) {
  let a = rand(0, tau),
    r = rand(0, 0.59);
  fallen(pile, r * cos(a), 0.26 - 0.38 * r, r * sin(a), 0.22, pick(["fan", "maple"]));
}
for (let i = -1; i <= 1; i++) ell(pile, i * 0.14, 0.093, 0.332, 0.073, 0.081, 0.143, 0x873449);
steam(pile, 0, 0.24, 0, 1.52, true);
rod(pile, [-0.51, 0.31, 0], [-0.67, 1.63, -0.49], 0.023, bamboo);
for (let i = -8; i <= 8; i++) rod(pile, [-0.51, 0.39, 0], [-0.49 + i * 0.021, 0, 0.12], 0.013, gold);
let zen = group(world, -5.81, 0.022, 6.81);
const rakeMap = painted(768, 1024, (c, w, h) => {
  let im = c.createImageData(w, h);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      let x = (i / w - 0.5) * 2.6,
        z = (j / h - 0.5) * 4.58,
        d = min(hypot(x + 0.23, z + 0.67), hypot(x - 0.34, z - 0.83)),
        u = ease(d, 0.77, 1.05),
        n = rand(-9, 9) + lerp(16 * sin(d * 55), 11 * sin(x * 55 + sin(z * 2)), u),
        k = (j * w + i) * 4;
      im.data.set([229 + n, 216 + n, 187 + n, 255], k);
    }
  c.putImageData(im, 0, 0);
});
plane(zen, 0, 0, 0, 2.6, 4.58, rakeMap, true);
for (let s of [-1, 1]) {
  box(zen, 1.31 * s, 0.01, 0, 0.054, 0.06, 4.63, wood);
  box(zen, 0, 0.01, 2.3 * s, 2.66, 0.06, 0.055, wood);
}
for (let [x, z, s] of [
  [-0.23, -0.67, 0.55],
  [-0.61, -0.38, 0.26],
  [0.19, -0.54, 0.18],
  [0.34, 0.83, 0.38],
  [0.63, 1.04, 0.24],
]) {
  shadow(zen, x, 0, z, s * 3, s * 2.6);
  rock(zen, x, 0, z, s * 0.75, s * 1.49, s * 0.69);
  tuft(zen, x, 0.041, z + s * 0.52, 0.17);
}
for (let i = 0; i < 18; i++) fallen(zen, rand(-1.2, 1.2), 0.012, rand(-2.18, 2.18), rand(0.09, 0.19));
rod(zen, [-1.24, 0.05, 1.94], [-1.22, 0.65, 0.42], 0.026, bamboo);
box(zen, -1.24, 0.078, 1.94, 0.42, 0.048, 0.05, oak);
for (let i = -5; i <= 5; i++) cyl(zen, -1.24 + 0.038 * i, 0.045, 1.94, 0.009, 0.068, bamboo);
for (let [x, z, s] of [
  [-6.48, 4.13, 0.81],
  [-4.96, 9.67, 0.76],
  [3.38, -1.61, 0.69],
  [-2.71, 0.94, 0.97],
])
  stoneLamp(world, x, 0, z, s, true);
let entry = group(world, -8.04, 0, 10.96);
for (let s of [-1, 1]) {
  box(entry, s * 1.07, 1.29, 0, 0.22, 2.58, 0.23, timber, true);
  box(entry, s * 1.07, 0.15, 0, 0.31, 0.3, 0.31, basalt);
  for (let j = 0; j < 12; j++) {
    let x = s * (1.25 + j * 0.225);
    if (s > 0 && j > 10) break;
    cyl(entry, x, 0.51, 0, 0.048, 1.02, bamboo);
    for (let h of [0.21, 0.72]) {
      ring(entry, x, h, 0, 0.055, 0.015, wood, "y", 10);
      rod(entry, [x - 0.11, h, -0.061], [x + 0.12, h, -0.061], 0.04, oak);
    }
  }
}
box(entry, 0, 2.38, 0, 2.79, 0.19, 0.24, timber, true);
curvedRoof(entry, 0, 2.57, 0, 3.17, 1.26, 0.46, roofBlue);
label(entry, 0, 2.39, 0.128, 0.65, 0.2, "星見庭");
let mail = group(entry, -1.52, 0, 0.51);
cyl(mail, 0, 0.4, 0, 0.096, 0.81, ink);
cyl(mail, 0, 1.06, 0, 0.236, 0.77, red);
ell(mail, 0, 1.46, 0, 0.264, 0.11, 0.264, red);
box(mail, 0, 1.27, 0.234, 0.278, 0.072, 0.02, ink);
label(mail, 0, 1.067, 0.243, 0.19, 0.18, "〒", "#ce301d", "#fff2d2");
label(mail, 0, 0.84, 0.242, 0.184, 0.104, "集配時刻");
let bike = group(entry, 2.24, 0.016, 0.38);
bike.rotation.y = -0.12;
for (let s of [-1, 1]) {
  let x = s * 0.576;
  ring(bike, x, 0.354, 0, 0.342, 0.032, ink);
  ring(bike, x, 0.354, 0, 0.316, 0.011, grey);
  for (let j = 0; j < 24; j++)
    rod(
      bike,
      [x, 0.354, 0],
      [x + 0.314 * cos((j * pi) / 12), 0.354 + 0.314 * sin((j * pi) / 12), 0],
      0.003,
      stone,
      0.003,
      4,
    );
}
for (let p of [
  [-0.576, 0.35, -0.06, 0.32],
  [-0.576, 0.35, -0.21, 0.83],
  [-0.21, 0.83, -0.06, 0.32],
  [-0.06, 0.32, 0.39, 0.79],
  [-0.21, 0.77, 0.39, 0.79],
  [0.576, 0.35, 0.36, 1.05],
])
  rod(bike, [p[0], p[1], 0], [p[2], p[3], 0], 0.024, teal);
ell(bike, -0.21, 0.864, 0, 0.136, 0.036, 0.086, wood);
rod(bike, [0.36, 1.05, -0.24], [0.36, 1.05, 0.24], 0.018, ink);
ring(bike, -0.06, 0.32, 0.04, 0.108, 0.013, grey);
let basket = pot(bike, 0.63, 0.74, 0, 0.201, 0.26, oak);
bouquet(basket, 0, 0.23, 0, 0.59, 4, 7);
cyl(basket, 0, 0.31, 0, 0.061, 0.22, paper, 0.15);
let well = group(world, -10.01, 0, 6.82);
cyl(well, 0, 0.42, 0, 0.693, 0.78, basalt);
for (let j = 0; j < 4; j++)
  for (let i = 0; i < 14; i++) {
    let a = (tau * (i + j * 0.5)) / 14;
    box(well, 0.66 * cos(a), 0.115 + j * 0.205, 0.66 * sin(a), 0.17, 0.192, 0.301, granite, true).rotation.y =
      -a;
  }
cyl(well, 0, 0.814, 0, 0.59, 0.003, ink);
for (let i = -3; i <= 3; i++) box(well, i * 0.18, 0.85, 0.27, 0.173, 0.05, 0.67, plank);
for (let s of [-1, 1]) box(well, 0.76 * s, 0.98, 0, 0.12, 1.96, 0.12, wood);
rod(well, [-0.88, 1.64, 0], [1, 1.64, 0], 0.094, wood);
for (let i = -5; i <= 5; i++) ring(well, i * 0.03, 1.64, 0, 0.103, 0.016, gold, "x");
rod(well, [0, 1.64, -0.1], [0, 0.81, -0.1], 0.014, oak);
bucket(well, 1, 0, 0.57);

let flowers = table(studio, -2.69, 0.04, 3.79, 1.93, 0.65, 0.74);
for (let x of [-0.45, 0.45]) {
  box(flowers, x, 0.595, 0.324, 0.88, 0.19, 0.03, timber, true);
  ell(flowers, x, 0.59, 0.358, 0.04, 0.04, 0.02, brass);
}
for (let i = 0; i < 11; i++) {
  let up = i < 6,
    x = up ? -0.81 + i * 0.31 : -0.88 + (i - 6) * 0.41,
    z = up ? -0.095 : 0.43,
    y = up ? 0.743 : 0,
    h = rand(0.26, 0.47),
    k = [6, 0, 3, 2, 4, 1, 5, 1, 4, 0, 6][i];
  pot(flowers, x, y, z, 0.144, h, pick([teal, grey, clay, blue]));
  let q = sway(flowers, x, y + h * 0.77, z, 0.23, i);
  bouquet(q, 0, 0, 0, rand(0.65, 0.88), k, 9);
  if (up) for (let j = 0; j < 20; j++) rand();
}
let sign = group(flowers, 1.12, 0, 0.44);
sign.rotation.x = -0.15;
box(sign, 0, 0.326, 0, 0.39, 0.55, 0.043, wood, true);
label(sign, 0, 0.35, 0.025, 0.321, 0.43, "秋の花|一束|三百円", "#344941", "#ffebc4");
for (let x of [-0.15, 0.15]) box(sign, x, 0.14, 0, 0.036, 0.29, 0.036, oak);
vase(flowers, 0.85, 0.74, 0.19, 0.085, 0.17, teal);
box(flowers, 0.87, 0.95, 0.18, 0.12, 0.05, 0.044, gold);
for (let s of [-1, 1]) {
  ring(flowers, 0.49 + s * 0.04, 0.757, 0.23, 0.032, 0.008, ink, "y");
  rod(flowers, [0.49 + s * 0.04, 0.76, 0.202], [0.49 - s * 0.048, 0.76, 0.04], 0.009, grey, 0.002);
}
for (let i = 0; i < 9; i++) ring(flowers, -0.52, 0.75 + i * 0.009, 0.19, 0.057, 0.007, oak, "y");
rod(flowers, [-0.25, 0.79, 0.22], [0.22, 0.79, 0.22], 0.045, 0xdfb970);
for (let i = 0; i < 41; i++) {
  let x = rand(-0.95, 1.02);
  ell(flowers, x, 0.022, rand(0.19, 0.57), 0.026, 0.007, 0.013, pick(flowerColors), 0);
}
for (let i = 0; i < 4; i++) {
  let q = sway(roofPart, -2.75 + i * 0.29, 3.7, 3.53, 0.23, i);
  cyl(q, 0, -0.25, 0, 0.006, 0.5, wood);
  let d = bouquet(q, 0, -0.48, 0, 0.57, i, 6, [clay, gold, 0x875087, orange][i]);
  d.rotation.z = pi;
}
for (let j = 0; j < 2; j++) {
  let rack = group(world, j ? -5.5 : -9.82, 0.022, 1.31);
  for (let row = 0; row < 3; row++) {
    let y = 0.23 + row * 0.32,
      z = -0.42 * row;
    table(rack, 0, 0, z, 2.04, 0.41, y);
    for (let i = -2; i <= 2; i++) {
      let q = group(rack, i * 0.386, y, z);
      pot(q, 0, 0, 0, 0.164, 0.143, j ? clay : teal);
      if (j) bouquet(q, 0, 0.14, 0, 0.54, 5, 4, [yellow, white, 0x9b55be][row]);
      else {
        ell(q, 0, 0.15, 0, 0.135, 0.081, 0.12, moss, 2);
        if ((i + row) % 3) {
          branch(
            q,
            [
              [0, 0.16, 0],
              [-0.04, 0.28, 0],
              [0.069, 0.39, 0],
              [0, 0.54, 0],
            ],
            0.031,
          );
          for (let k = 0; k < 3; k++)
            cluster(
              q,
              [0.11, -0.064, 0][k],
              0.34 + k * 0.1,
              0,
              0.121,
              0.09,
              0.096,
              (i + row) % 2 ? "maple" : "green",
              0,
              0.32,
            );
        }
      }
    }
  }
}
let jar = group(world, -4.12, 0.01, 1.21);
ell(jar, 0, 0.43, 0, 0.49, 0.46, 0.49, 0x774037);
cyl(jar, 0, 0.77, 0, 0.34, 0.124, clay, 0.402);
ring(jar, 0, 0.841, 0, 0.39, 0.03, bronze, "y");
cyl(jar, 0, 0.839, 0, 0.368, 0.009, teal);
fallen(jar, 0.14, 0.858, 0.11, 0.16);
for (let i = 0; i < 4; i++) {
  let q = mobile(jar);
  ell(q, 0.21, 0.851, 0, 0.036, 0.014, 0.077, orange);
  ell(q, 0.21, 0.85, -0.093, 0.05, 0.009, 0.035, red);
  motions.push((t) => (q.rotation.y = i * 1.57 + 0.6 * t + 0.32 * sin(t + i)));
}
pot(world, -4.49, 0, 1.73, 0.19, 0.24);
rod(world, [-4.37, 0.04, 1.98], [-4.63, 0.43, 1.74], 0.023, oak);
ell(world, -4.37, 0.04, 1.98, 0.084, 0.023, 0.13, grey);
function spinner(p, x, y, z, s) {
  let q = mobile(p, x, y, z);
  q.scale.setScalar(s);
  let color = pick([red, orange, yellow, white]);
  for (let j = 0; j < 4; j++) {
    let v = group(q);
    v.rotation.z = (j * pi) / 2;
    quad(v, [0, 0, 0], [0.19, 0.19, 0], [0, 0.19, 0.055], [0, 0, 0.014], color);
    quad(v, [0, 0, 0.017], [0, 0.19, 0.055], [-0.084, 0.092, 0.098], [0, 0, 0.017], cream);
  }
  ell(q, 0, 0, 0.072, 0.026, 0.026, 0.026, gold);
  let ph = rand(0, 6);
  motions.push((t) => {
    let u = t + 0.18 * x + ph * 0.06,
      v = mod(u, 30);
    q.rotation.z = ph + tau * (4 * ease(v, 10.7, 15.8) + ease(v, 21 + ph * 0.4, 24 + ph * 0.4));
  });
}
let mills = group(world, 4.48, 0, 1.76);
for (let x of [-1, 1]) box(mills, x, 0.94, 0, 0.09, 1.88, 0.09, wood);
for (let j = 0; j < 4; j++) {
  box(mills, 0, 0.39 + j * 0.42, 0, 2.26, 0.052, 0.05, wood);
  for (let i = 0; i < 6; i++) spinner(mills, -0.93 + 0.372 * i, 0.39 + j * 0.42, 0.04, 0.7);
}
for (let i = 0; i < 4; i++) {
  let g = group(world, 4.26 + i * 0.45, 0, 3.79);
  cyl(g, 0, 0.103, 0, 0.215, 0.19, basalt);
  ell(g, 0, 0.381, 0, 0.19, 0.24, 0.17, granite);
  ell(g, 0, 0.685, 0, 0.174, 0.17, 0.17, granite);
  ell(g, 0, 0.793, 0, 0.186, 0.109, 0.18, red);
  ring(g, 0, 0.769, 0, 0.177, 0.019, vermilion, "y");
  ell(g, 0, 0.511, 0.127, 0.129, 0.13, 0.034, red);
  for (let s of [-1, 1]) {
    ell(g, s * 0.061, 0.681, 0.157, 0.026, 0.008, 0.007, ink);
    ell(g, s * 0.052, 0.41, 0.179, 0.04, 0.068, 0.041, stone);
  }
  ell(g, 0, 0.628, 0.163, 0.024, 0.006, 0.005, ink);
  ell(g, 0.133, 0.236, 0.148, 0.057, 0.054, 0.057, orange);
  cyl(g, 0, 0.201, 0.176, 0.028, 0.006, brass);
  if (i % 2) {
    cyl(g, -0.21, 0.19, 0.2, 0.01, 0.38, oak);
    spinner(g, -0.21, 0.39, 0.21, 0.29);
  }
}
for (let [x, z] of [
  [-9.2, 4.8],
  [-10.4, 8],
  [-5.1, 10.7],
  [4.2, 5.6],
  [9.7, 6.7],
  [10.7, 0.1],
  [3, -2.6],
  [-2.8, 3.5],
  [-1, -0.6],
]) {
  ell(world, x, -0.011, z, 0.73, 0.24, 0.53, moss, 2);
  for (let i = 0; i < 9; i++) {
    let a = i * 2.4;
    tuft(world, x + 0.61 * cos(a), 0.066, z + 0.41 * sin(a), rand(0.14, 0.38), pick([leaf, moss, bamboo]));
  }
  for (let i = 0; i < 4; i++) {
    let q = group(world, x + rand(-0.42, 0.42), 0.19, z + rand(-0.22, 0.22));
    cyl(q, 0, 0.062, 0, 0.022, 0.13, cream);
    ell(q, 0, 0.14, 0, 0.082, 0.053, 0.081, clay);
  }
}
for (let [x, z] of [
  [-3.47, 6.7],
  [3.78, 5.19],
  [-1.72, 4.87],
  [1.61, 4.56],
  [1.27, -1.5],
  [3.23, -3.13],
])
  for (let i = 0; i < 6; i++)
    grass(world, x + rand(-0.36, 0.36), 0.01, z + rand(-0.28, 0.28), rand(0.65, 1.23));
