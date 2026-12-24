// The walls, sliding screens and roof are separate assemblies so the cutaway can open for a close view.
const studio = group(world, -7.64, floorY, -4.55),
  roofPart = mobile(studio),
  frontPart = mobile(studio),
  sidePart = mobile(studio),
  backPart = mobile(studio);
const ricePaper = new T.MeshStandardMaterial({
  color: 0xffeac3,
  emissive: 0x502809,
  side: T.DoubleSide,
  transparent: true,
  opacity: 0.84,
});
const tatami = painted(512, 256, (c, w, h) => {
  c.fillStyle = "#d3bc7b";
  c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) {
    c.fillStyle = pick(["#83694363", "#f8e699bb", "#b3995e"]);
    c.fillRect(0, y, w, 1);
  }
  for (let x = 0; x < w; x += 12) {
    c.fillStyle = "#68573238";
    c.fillRect(x, 0, 1, h);
  }
  for (let y of [0, h - 11]) {
    c.fillStyle = "#314b43";
    c.fillRect(0, y, w, 11);
    for (let x = 0; x < w; x += 9) {
      c.fillStyle = "#c0a25f";
      c.fillRect(x, y + 4, 3, 3);
    }
  }
});
function drawing(type) {
  return painted(384, 512, (c, w, h) => {
    c.fillStyle = type === "sky" ? "#182d50" : "#f9eacf";
    c.fillRect(0, 0, w, h);
    const line = (pts, col, n = 2) => {
      c.beginPath();
      pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.strokeStyle = col;
      c.lineWidth = n;
      c.stroke();
    };
    if (type === "view" || type === "torii") {
      let painted = type === "view";
      c.save();
      c.beginPath();
      c.rect(17, 18, 349, 457);
      c.clip();
      if (painted) {
        c.fillStyle = "#a5d7df";
        c.fillRect(0, 0, w, 283);
        c.fillStyle = "#c3c556";
        c.fillRect(0, 247, w, 222);
        c.fillStyle = "#54c6cf";
        c.beginPath();
        c.ellipse(59, 391, 217, 95, -0.13, 0, tau);
        c.fill();
        for (let i = 0; i < 560; i++) {
          let x = rand(-40, 402),
            y = rand(38, 255);
          if (x > 112 && x < 310 && y < 148) continue;
          c.fillStyle = pick(["#d35324", "#ffc342", "#a82f21", "#f78e20", "#637939"]);
          c.beginPath();
          c.ellipse(x, y, rand(4, 26), rand(2, 13), rand(-1, 1), 0, tau);
          c.fill();
        }
      }
      for (let s of [-1, 1])
        line(
          [
            [213 + s * 72, 155],
            [213 + s * 79, 357],
          ],
          painted ? "#c63320" : "#685540",
          painted ? 18 : 5,
        );
      line(
        [
          [92, 204],
          [335, 204],
        ],
        painted ? "#e2431c" : "#6d5748",
        13,
      );
      line(
        [
          [83, 135],
          [125, 145],
          [301, 145],
          [344, 134],
        ],
        "#35293c",
        18,
      );
      line(
        [
          [90, 152],
          [334, 152],
        ],
        painted ? "#e43e21" : "#726856",
        13,
      );
      if (painted) {
        for (let i = 0; i < 19; i++) {
          c.strokeStyle = "#ddf8e2";
          c.lineWidth = rand(1, 4);
          c.beginPath();
          let x = rand(0, 184),
            y = rand(342, 444);
          c.moveTo(x, y);
          c.lineTo(x + rand(8, 50), y);
          c.stroke();
        }
        for (let i = 0; i < 35; i++)
          leafPath(c, "maple", rand(0, 384), rand(0, 440), rand(5, 21), rand(0, 6), "#be271c");
        c.fillStyle = "#f9eacf";
        c.beginPath();
        c.moveTo(37, 489);
        c.lineTo(221, 402);
        c.lineTo(262, 419);
        c.lineTo(384, 293);
        c.lineTo(384, 512);
        c.lineTo(0, 512);
        c.fill();
      }
      for (let i = 0; i < 12; i++)
        line(
          [
            [rand(196, 301), rand(373, 467)],
            [rand(244, 357), rand(345, 435)],
          ],
          "#8f837082",
          1,
        );
      c.restore();
    } else if (type === "sky" || type === "stars" || type === "moon") {
      let dark = type === "sky",
        col = dark ? "#f2c172" : "#5b5072";
      c.strokeStyle = col;
      c.lineWidth = 1.4;
      for (let r of [58, 108, 151, 161]) {
        c.beginPath();
        c.arc(192, 214, r, 0, tau);
        c.stroke();
      }
      for (let j = 0; j < 24; j++) {
        let a = (tau * j) / 24;
        line(
          [
            [192 + 151 * cos(a), 214 + 151 * sin(a)],
            [192 + 161 * cos(a), 214 + 161 * sin(a)],
          ],
          col,
        );
      }
      for (let j = 0; j < 6; j++) {
        let x = rand(81, 265),
          y = rand(115, 309),
          pts = [];
        for (let i = 0; i < 6; i++) {
          x += rand(-32, 32);
          y += rand(-22, 22);
          pts.push([x, y]);
          c.fillStyle = dark ? "#fff3cd" : "#344964";
          c.beginPath();
          c.arc(x, y, rand(2, 5), 0, tau);
          c.fill();
        }
        line(pts, col);
      }
      if (dark)
        for (let i = 0; i < 233; i++) {
          c.fillStyle = "#cfefff";
          c.fillRect(rand(12, 372), rand(15, 382), rand(1, 3), 2);
        }
      for (let j = 0; j < 7; j++) {
        let x = 55 + 45 * j;
        c.fillStyle = col;
        c.beginPath();
        c.arc(x, 404, 16, 0, tau);
        c.fill();
        c.fillStyle = dark ? "#182d50" : "#f9eacf";
        if (j !== 3) {
          c.beginPath();
          c.arc(x + (j - 3) * 6, 402, 15, 0, tau);
          c.fill();
        }
      }
      c.textAlign = "center";
      c.font = "25px serif";
      c.fillStyle = col;
      c.fillText(type === "moon" ? "月 の 満 ち 欠 け" : "秋 の 星 座", 192, 470);
    } else if (type === "maple" || type === "scroll") {
      line(
        [
          [81, 410],
          [144, 284],
          [147, 171],
          [276, 78],
        ],
        "#68432c",
        5,
      );
      for (let i = 0; i < 15; i++)
        leafPath(
          c,
          "maple",
          rand(77, 283),
          rand(78, 358),
          rand(19, 51),
          rand(-1, 1),
          pick(["#b63e20", "#de601c", "#982e25"]),
        );
      c.fillStyle = "#473527";
      c.font = "38px KaiTi";
      c.fillText("秋 澄", 102, 462);
      c.fillStyle = "#be3722";
      c.fillRect(275, 436, 24, 24);
    } else {
      for (let i = 0; i < 19; i++) {
        let y = 46 + i * 22;
        line(
          [
            [26, y],
            [357, y],
          ],
          "#ac9f86",
          1,
        );
        c.fillStyle = "#4d4054";
        c.font = "14px KaiTi,serif";
        c.fillText(
          [
            "霜月　七日　　快晴　　月齢　九・四",
            "夕暮れに西の空を見上げる。木々が金色に染まる。",
            "雲の切れ間に一番星。庭の水面にも小さな光。",
            "観測記録　　赤経　　二十二時　　北の空",
            "風が静まるまで、ここでお茶をもう一杯。",
          ][i % 5],
          29,
          y - 4,
        );
        for (let j = 0; j < 23; j++) rand();
      }
      if (type === "note") {
        c.fillStyle = "#faf1db";
        c.fillRect(116, 94, 221, 199);
        c.strokeStyle = "#514e75";
        c.beginPath();
        c.arc(220, 192, 89, 0, tau);
        c.stroke();
        line(
          [
            [158, 152],
            [205, 213],
            [249, 208],
            [266, 247],
          ],
          "#554d7e",
          4,
        );
        for (let i = 0; i < 7; i++) {
          c.fillStyle = "#b78a32";
          c.fillRect(rand(161, 280), rand(135, 245), 8, 8);
        }
      }
    }
    for (let i = 0; i < 1300; i++) {
      c.fillStyle = "#a2875b10";
      c.fillRect(rand(0, w), rand(0, h), rand(1, 6), rand(1, 4));
    }
  });
}
const art = Object.fromEntries(
  ["view", "torii", "maple", "scroll", "note", "text", "sky", "stars", "moon"].map((k) => [k, drawing(k)]),
);
function framed(p, x, y, z, w, h, m, c = cedar) {
  box(p, x, y, z, w + 0.081, h + 0.081, 0.046, c, true);
  plane(p, x, y, z + 0.025, w, h, m);
}
function page(p, x, y, z, w, h, m, angle = 0) {
  let g = group(p, x, y, z);
  g.rotation.y = angle;
  plane(g, 0, 0, 0, w, h, m, true);
  return g;
}
function book(p, x, y, z, s = 1, open = true) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  for (let k of [-1, 1]) {
    let q = group(g);
    q.rotation.z = k * 0.093;
    box(q, k * 0.146, 0.018, 0, 0.292, 0.036, 0.394, 0x5b4438, true);
    box(q, k * 0.146, 0.055, 0, 0.277, 0.044, 0.375, paper);
    page(q, k * 0.146, 0.079, 0, 0.27, 0.363, k === 1 && open ? art.note : art.text);
  }
  let turning = mobile(g, 0, 0.087, 0);
  page(turning, 0.137, 0.004, 0, 0.27, 0.363, open ? art.note : art.text);
  motions.push((t) => {
    let u = mod(t + 15.7, 30);
    turning.rotation.z = 0.09 + (pi - 0.18) * smooth(mod(u, 1.08) / 1.08) * pulse(u, 0, 0.2, 2.7, 3.07);
  });
  return g;
}
function vase(p, x, y, z, r, h, c = teal) {
  let g = group(p, x, y, z);
  ell(g, 0, h * 0.36, 0, r, h * 0.36, r, c);
  cyl(g, 0, h * 0.72, 0, r * 0.53, h * 0.49, c, r * 0.43);
  ring(g, 0, h * 0.97, 0, r * 0.46, r * 0.064, brass, "y");
  return g;
}
function kettle(p, x, y, z, s, c = ink) {
  let g = group(p, x, y, z);
  g.scale.setScalar(s);
  ell(g, 0, 0.135, 0, 0.188, 0.145, 0.188, c);
  cyl(g, 0, 0.268, 0, 0.119, 0.025, c, 0.093);
  ell(g, 0, 0.301, 0, 0.035, 0.029, 0.035, bronze);
  tube(
    g,
    [
      [0.12, 0.099, 0],
      [0.218, 0.152, 0],
      [0.29, 0.243, 0],
    ],
    0.041,
    c,
  );
  ring(g, 0, 0.19, 0, 0.177, 0.014, bronze, "z", 20, pi);
  return g;
}
for (let x of [-3.81, -1.87, 0, 1.87, 3.81])
  for (let z of [-3.67, -1.23, 1.16, 4.19]) {
    box(studio, x, -1.08, z, 0.47, 0.33, 0.47, granite, true);
    box(studio, x, -0.53, z, 0.23, 0.91, 0.23, darkWood, true);
  }
for (let i = 0; i < 7; i++) {
  let x = -3.61 + i * 1.12;
  box(studio, x, -0.94, 3.13, 0.7, 0.61, 0.63, timber, true);
  for (let y of [-1.14, -0.78]) box(studio, x, y, 3.455, 0.71, 0.05, 0.03, cedar);
  pot(studio, x + 0.23, -1.21, 3.91, 0.19, 0.37, pottery);
}
for (let x of [-3.36, -1.08, 1.19, 3.43]) vase(studio, x, -1.21, 4.08, 0.21, 0.51, clay);
box(studio, 0, -0.15, 0.26, 7.98, 0.22, 8.23, darkWood, true);
for (let i = 0; i < 36; i++)
  box(studio, 0, -0.028, -3.72 + i * 0.226, 7.99, 0.056, 0.221, i % 4 ? plank : timber, true);
for (let j = 0; j < 4; j++)
  for (let i = 0; i < 3; i++)
    box(studio, -2.48 + i * 2.12, 0.027, -2.68 + j * 1.65, 2.113, 0.052, 1.645, tatami, true);
for (let i = 0; i < 5; i++) {
  box(studio, 0, -0.107 - i * 0.247, 4.51 + i * 0.319, 2.31, 0.202, 0.343, plank, true);
  for (let k of [-1, 1])
    box(studio, k * 0.98, -0.66 - i * 0.116, 4.51 + i * 0.319, 0.103, 1.12 - i * 0.24, 0.16, cedar);
}
flagstone(world, -7.64, 0.01, 1.83, 2.45, 0.76, granite, 0.11);
for (let k of [-1, 1]) {
  let g = group(world, -7.44 + k * 0.112, 0.136, 1.84);
  g.rotation.y = 0.12 * k;
  ell(g, 0, 0.025, 0, 0.088, 0.028, 0.18, 0x74523a);
  ell(g, 0, 0.068, -0.06, 0.094, 0.053, 0.087, 0xc15b32);
  box(g, 0, 0.106, -0.054, 0.152, 0.009, 0.034, cream);
}
box(backPart, -0.44, 1.79, -3.58, 6.52, 3.52, 0.13, cream, true);
for (let i = 0; i < 32; i++) box(backPart, -3.59 + i * 0.203, 0.42, -3.494, 0.194, 0.81, 0.04, timber);
for (let x of [-3.66, -2.31, 1.73, 2.81])
  for (let z of [-3.51, 3.14]) box(studio, x, 1.83, z, 0.152, 3.67, 0.154, darkWood, true);
for (let z of [-3.52, -0.36, 3.14]) box(studio, -0.43, 3.63, z, 6.68, 0.184, 0.185, timber, true);
for (let x of [-3.66, 2.81]) box(studio, x, 3.61, -0.19, 0.19, 0.21, 6.91, timber, true);
for (let z of [-3.51, -1.73, 0.18, 1.71, 3.16]) box(sidePart, 2.81, 1.76, z, 0.131, 3.53, 0.14, timber, true);
// Circular opening through plaster, with a narrow wooden sill.
let wallPts = [
    [-0.0, 0],
    [6.52, 0],
    [6.52, 3.53],
    [0, 3.53],
  ],
  hole = circle(3.27, 1.85, 1.01, 64).slice(0, -1);
let rightWall = mesh(
  sidePart,
  new T.ExtrudeGeometry(polygon(wallPts, [hole]), { depth: 0.085, bevelEnabled: false }),
  cream,
  2.83,
  0,
  3.08,
);
rightWall.rotation.y = pi / 2;
ring(sidePart, 2.824, 1.85, -0.19, 1.015, 0.067, cedar, "x", 64);
box(sidePart, 2.82, 1.26, -0.19, 0.14, 0.043, 1.68, wood);
for (let i = -2; i <= 2; i++)
  box(sidePart, 2.82, 1.05 + 0.021 * i * i, -0.19 + i * 0.27, 0.045, 0.38 - 0.04 * i * i, 0.026, wood);
for (let i = 0; i < 20; i++) box(sidePart, 2.94, 0.38, 2.94 - i * 0.315, 0.043, 0.73, 0.304, timber);
for (let k of [-1, 1]) {
  let x = k < 0 ? -2.97 : 2.25;
  lattice(frontPart, x, 1.39, 3.16, k < 0 ? 1.29 : 1.02, 2.72, cedar, glass, 4, 6);
  box(frontPart, x, 0.25, 3.17, k < 0 ? 1.28 : 1, 0.45, 0.076, timber, true);
  box(frontPart, x, 1.15, 3.216, 0.037, 0.22, 0.02, brass);
}
lattice(frontPart, -0.43, 3.16, 3.16, 6.41, 0.58, cedar, ricePaper, 32, 2);
for (let i = 0; i < 3; i++) box(studio, -0.39, 0.014, 3.09 + i * 0.045, 6.42, 0.018, 0.012, ink);
lattice(studio, -3.66, 1.62, -2.69, 1.66, 3.18, cedar, ricePaper, 6, 6).rotation.y = pi / 2;
for (let i = 0; i < 3; i++) box(studio, -3.69, 0.18 + i * 0.22, 0.62, 0.09, 0.125, 4.94, timber);
const roofSlope = 0.34,
  roofTop = 5.14,
  skyHoleX = 0.14,
  skyHoleZ = -0.4,
  skyHoleR = 1.17;
function roofY(z) {
  return roofTop + roofSlope * (z - 0.86);
}
let roofDeck = group(roofPart, 0, roofTop, 0.86);
roofDeck.rotation.x = -Math.atan(roofSlope);
let skz = (skyHoleZ - 0.86) * hypot(1, roofSlope),
  sl = hypot(1, roofSlope);
let panel = slab(
  roofDeck,
  [
    [-4.23, -5.22 * sl],
    [4.17, -5.22 * sl],
    [4.17, 0],
    [-4.23, 0],
  ],
  -0.13,
  0.15,
  roofBlue,
  [circle(skyHoleX, skz, skyHoleR, 64).slice(0, -1)],
);
ring(roofDeck, skyHoleX, 0.057, skz, skyHoleR, 0.083, brass, "y", 64);
ring(roofDeck, skyHoleX, -0.117, skz, skyHoleR, 0.076, wood, "y", 64);
for (let i = 0; i < 42; i++) {
  let x = -4.13 + i * 0.2,
    h = abs(x - skyHoleX) < skyHoleR + 0.035 ? sqrt((skyHoleR + 0.035) ** 2 - (x - skyHoleX) ** 2) : 0;
  for (let [a, b] of h
    ? [
        [-5.22 * sl, skz - h],
        [skz + h, 0],
      ]
    : [[-5.22 * sl, 0]]) {
    if (b - a < 0.01) continue;
    rod(roofDeck, [x, 0.048, a], [x, 0.048, b], 0.037, slate, 0.037, 7);
    if (i % 4 === 0) box(roofDeck, x, -0.174, (a + b) / 2, 0.091, 0.106, b - a, darkWood);
  }
  cyl(roofDeck, x, 0.016, -5.22 * sl, 0.068, 0.08, roofBlue, 0.068, 10).rotation.x = pi / 2;
}
for (let j = 1; j < 18; j++) {
  let z = -j * 0.305,
    h = abs(z - skz) < skyHoleR ? sqrt(skyHoleR ** 2 - (z - skz) ** 2) : 0;
  for (let [a, b] of h
    ? [
        [-4.21, skyHoleX - h],
        [skyHoleX + h, 4.16],
      ]
    : [[-4.21, 4.16]])
    box(roofDeck, (a + b) / 2, 0.034, z, b - a, 0.019, 0.026, 0x58617a);
}
rod(roofPart, [-4.29, roofTop + 0.068, 0.86], [4.26, roofTop + 0.068, 0.86], 0.125, slate, 0.125, 16);
for (let s of [-1, 1]) {
  let x = s * 4.04;
  rod(roofPart, [x, roofTop, 0.86], [x, 3.82, 4.37], 0.099, cedar, 0.1, 4);
  rod(roofPart, [x, 3.7, -4.33], [x, roofTop, 0.86], 0.101, cedar, 0.1, 4);
  ell(roofPart, x, roofTop + 0.098, 0.86, 0.151, 0.195, 0.141, slate, 2);
}
box(roofPart, 0, 3.79, 4.28, 8.24, 0.16, 0.163, timber, true);
for (let x of [-3.91, -3.23, 3.25, 3.91])
  rod(roofPart, [x, roofTop, 0.86], [x, 3.79, 4.28], 0.057, wood, 0.057, 4);
for (let i = 0; i < 95; i++) {
  let x = rand(-4, 4),
    z = rand(-5.36, -0.05);
  if (hypot(x - skyHoleX, z - skz) > 1.31)
    fallen(roofDeck, x, 0.093, z, rand(0.111, 0.26), pick(["fan", "maple"]));
}
for (let k of [-1, 1]) box(roofPart, k * 3.85, 1.89, 4.19, 0.118, 3.78, 0.118, timber, true);
for (let i = 0; i < 35; i++)
  ring(roofPart, 3.99, 3.69 - i * 0.114, 4.29, 0.067, 0.009, bronze, i % 2 ? "x" : "z", 10);
pot(world, -3.65, 0.015, -0.26, 0.37, 0.46, granite);
cyl(world, -3.65, 0.479, -0.26, 0.34, 0.012, 0x358f99);
for (let i = 0; i < 9; i++) {
  let q = sway(roofPart, -3.53 + i * 0.24, 3.71, 4.18, 0.13, i);
  rod(q, [0, 0, 0], [0, -1, 0], 0.006, wood);
  for (let j = 0; j < 4; j++) {
    let y = -0.17 - 0.24 * j + 0.044 * sin(i);
    ell(q, 0, y, 0, 0.089, 0.119, 0.079, j % 2 ? 0xe56b1b : 0xe99122, 2);
    ell(q, 0, y + 0.11, 0, 0.043, 0.018, 0.048, bark, 0);
  }
}
let chime = sway(roofPart, 1.03, 3.76, 4.33, 0.49, 3);
rod(chime, [0, 0, 0], [0, -0.62, 0], 0.006, ink);
ell(chime, 0, -0.25, 0, 0.115, 0.115, 0.115, glass);
ring(chime, 0, -0.312, 0, 0.1, 0.011, teal, "y");
box(chime, 0, -0.717, 0, 0.079, 0.31, 0.008, 0x59c9d5);
for (let k of [-1, 1]) {
  let g = sway(studio, k * 1.96 - 0.43, 3.54, 1.21, 0.11, k);
  rod(g, [0, 0, 0], [0, -0.56, 0], 0.013, ink);
  lantern(g, 0, -0.74, 0, 1.17);
}
let fan = mobile(studio, -1.6, 3.38, -0.15);
cyl(fan, 0, 0.14, 0, 0.035, 0.34, ink);
cyl(fan, 0, 0, 0, 0.134, 0.13, bronze);
for (let j = 0; j < 4; j++) {
  let q = group(fan);
  q.rotation.y = (j * pi) / 2;
  box(q, 0.42, 0, 0, 0.72, 0.029, 0.13, wood, true).rotation.x = 0.18;
}
motions.push((t) => (fan.rotation.y = 0.51 * t));
for (let i = 0; i < 26; i++)
  rod(studio, [3.79, 3.61 - i * 0.034, 1.13], [3.79, 3.61 - i * 0.034, 3.13], 0.015, bamboo, 0.015, 5);
rod(studio, [3.79, 2.73, 1.11], [3.79, 2.73, 3.14], 0.074, bamboo);
let telescope = group(studio, 3.07, 0, 3.85);
for (let i = 0; i < 3; i++)
  rod(telescope, [0.41 * cos((i * tau) / 3), 0, 0.41 * sin((i * tau) / 3)], [0, 1.15, 0], 0.034, oak, 0.047);
let scope = group(telescope, 0, 1.27, 0);
scope.rotation.y = -0.59;
scope.rotation.z = 0.57;
rod(scope, [-0.65, 0, 0], [0.56, 0, 0], 0.072, brass, 0.117, 24);
rod(scope, [0.54, 0, 0], [0.69, 0, 0], 0.141, bronze, 0.141, 24);
rod(scope, [0.69, 0, 0], [0.704, 0, 0], 0.119, blue);
rod(scope, [-0.72, 0, 0], [-0.94, 0, 0], 0.056, ink);
for (let x of [-0.58, -0.07, 0.13, 0.49]) ring(scope, x, 0, 0, 0.077 + (x + 0.65) * 0.039, 0.013, cream, "x");
function parasol(p, x, y, z, r, open = true) {
  let g = group(p, x, y, z);
  rod(g, [0, 0, 0], [0, r * 1.87, 0], 0.027, wood);
  for (let i = 0; i < 36; i++) {
    let a = (i * tau) / 36,
      b = ((i + 1) * tau) / 36;
    let point = (u, v) => [
      cos(u) * r * v * (open ? 1 : 0.13),
      r * (1.81 - (open ? 0.36 : 1.07) * v),
      sin(u) * r * v * (open ? 1 : 0.13),
    ];
    for (let [u, v] of [
      [0, 0.73],
      [0.73, 0.77],
      [0.77, 0.93],
      [0.93, 1],
    ])
      quad(
        g,
        point(a, u),
        point(b, u),
        point(b, v),
        point(a, v),
        u === 0.73 ? cream : u === 0.93 ? vermilion : i % 3 ? red : 0xd51d23,
      );
    rod(g, point(a, 0), point(a, 1), 0.008, cedar);
  }
  return g;
}
parasol(studio, 3.22, 0, 2.56, 0.91, false).rotation.z = 0.23;
bucket(studio, 3.27, 0, 3.48, 0.26, 0.27);
for (let i = 0; i < 17; i++)
  ell(
    studio,
    3.27 + rand(-0.16, 0.16),
    0.28 + rand(0, 0.05),
    3.48 + rand(-0.15, 0.15),
    0.045,
    0.061,
    0.048,
    i % 2 ? wood : bronze,
    2,
  );
function table(p, x, y, z, w, d, h, c = plank) {
  let g = group(p, x, y, z);
  box(g, 0, h - 0.043, 0, w, 0.086, d, c, true);
  for (let a of [-1, 1])
    for (let b of [-1, 1])
      box(g, a * (w / 2 - 0.09), h * 0.48, b * (d / 2 - 0.08), 0.069, h * 0.94, 0.069, cedar);
  shadow(g, 0, 0.057, 0, w * 1.55, d * 1.89);
  return g;
}
let tea = table(studio, 0.1, 0.055, 1.78, 1.67, 0.83, 0.39);
kettle(tea, -0.56, 0.39, 0.04, 0.84, teal);
for (let x of [-0.34, 0.14]) {
  cup(tea, x, 0.39, -0.17, 0.81);
  steam(tea, x, 0.53, -0.17, 0.45);
}
book(tea, 0.5, 0.392, 0.01, 0.92, false).rotation.y = -0.19;
for (let x of [0.431, 0.568]) ring(tea, x, 0.51, 0.04, 0.058, 0.005, bronze, "y");
rod(tea, [0.483, 0.51, 0.04], [0.518, 0.51, 0.04], 0.005, bronze);
for (let x of [0.38, 0.62]) rod(tea, [x, 0.51, 0.04], [x, 0.51, 0.21], 0.005, bronze);
cyl(tea, -0.18, 0.408, 0.17, 0.14, 0.025, white);
for (let i = 0; i < 3; i++)
  ell(tea, -0.25 + i * 0.07, 0.448, 0.17, 0.045, 0.043, 0.045, [rose, cream, moss][i]);
bucket(tea, -0.71, 0.402, -0.235, 0.123, 0.086);
for (let i = 0; i < 5; i++)
  ell(tea, -0.71 + 0.065 * cos(i * 1.26), 0.51, -0.235 + 0.063 * sin(i * 1.26), 0.053, 0.052, 0.053, orange);
cyl(tea, 0.119, 0.409, 0.16, 0.134, 0.025, white);
slab(
  tea,
  [
    [0.04, 0.11],
    [0.22, 0.16],
    [0.08, 0.24],
  ],
  0.43,
  0.07,
  gold,
);
berry(tea, 0.116, 0.515, 0.16, 0.027);
lime(tea, 0.085, 0.512, 0.19, 0.037, 0.35);
for (let [x, z] of [
  [-0.19, 1.01],
  [0.27, 2.53],
  [1.41, 1.83],
  [-1.08, 1.72],
]) {
  let o = box(studio, x, 0.123, z, 0.63, 0.126, 0.59, x < 0 ? 0x9d3844 : 0x3a6579, true);
  o.rotation.y = rand(-0.16, 0.16);
}
pot(studio, 1.82, 0.06, 0.96, 0.27, 0.29, 0x75493b);
cyl(studio, 1.82, 0.36, 0.96, 0.24, 0.018, hot);
kettle(studio, 1.82, 0.37, 0.96, 1, ink);
steam(studio, 2.11, 0.62, 0.96, 0.55);
let easel = group(studio, -2.52, 0.055, 1.62);
easel.rotation.y = 0.37;
for (let k of [-1, 1]) rod(easel, [k * 0.48, 0, 0.14], [k * 0.12, 1.98, -0.12], 0.036, oak, 0.036, 4);
rod(easel, [0, 0, -0.58], [0, 1.66, 0], 0.044, wood);
box(easel, 0, 0.7, 0.14, 1.24, 0.076, 0.17, wood, true);
framed(easel, 0, 1.38, 0.11, 1.04, 1.26, art.view, oak);
box(easel, 0, 2.04, 0.13, 0.24, 0.058, 0.065, brass);
let paints = group(studio, -2.39, 0.06, 2.26);
box(paints, 0, 0.104, 0, 0.66, 0.2, 0.34, timber, true);
for (let i = 0; i < 8; i++) {
  let x = -0.26 + i * 0.075;
  box(paints, x, 0.226, 0, 0.06, 0.054, 0.21, white);
  box(paints, x, 0.227, 0.036, 0.062, 0.057, 0.06, flowerColors[i % 7]);
  cyl(paints, x, 0.226, -0.13, 0.018, 0.051, ink).rotation.x = pi / 2;
}
ell(paints, 0.59, 0.031, 0, 0.21, 0.021, 0.14, oak);
for (let i = 0; i < 6; i++)
  ell(
    paints,
    0.59 + 0.16 * cos(i * 1.04),
    0.053,
    0.105 * sin(i * 1.04),
    0.027,
    0.012,
    0.024,
    flowerColors[i],
  );
bucket(paints, -0.57, 0, 0, 0.11, 0.19, steelColor());
cyl(paints, -0.57, 0.195, 0, 0.097, 0.01, 0x846b58);
function steelColor() {
  return 0x799498;
}
for (let i = 0; i < 9; i++) {
  let a = i * 2.4,
    x = -0.57 + 0.16 * cos(a),
    z = 0.16 * sin(a),
    y = rand(0.28, 0.49);
  rod(paints, [-0.57, 0.08, 0], [x, y, z], 0.008, wood);
  ell(paints, x, y + 0.028, z, 0.013, 0.038, 0.012, flowerColors[i % 7], 2);
}
box(paints, 0.26, 0.027, 0.36, 0.43, 0.039, 0.18, teal);
for (let i = 0; i < 6; i++) box(paints, 0.107 + i * 0.063, 0.05, 0.36, 0.054, 0.012, 0.11, flowerColors[i]);
for (let i = 0; i < 5; i++) {
  let g = mobile(studio, -2.81 + rand(-0.54, 0.85), 0.07 + i * 0.004, rand(-0.16, 1.03));
  g.rotation.y = rand(-0.6, 0.6);
  page(g, 0, 0, 0, 0.39, 0.5, pick([art.maple, art.torii, art.stars]));
  motions.push((t) => (g.rotation.x = 0.035 + wind(t, -7, 0) * (0.23 + 0.14 * sin(t * 5 + i))));
}
for (let i = 0; i < 4; i++) {
  let x = -3.18 + i * 0.48;
  framed(
    backPart,
    x,
    1.46 + (i % 2) * 0.26,
    -3.45,
    0.35,
    0.47,
    [art.maple, art.torii, art.stars, art.note][i],
    cream,
  );
  box(backPart, x, 1.72 + (i % 2) * 0.26, -3.412, 0.111, 0.039, 0.006, 0xd7c383);
}
box(backPart, -0.18, 0.18, -3.06, 1.61, 0.24, 0.78, darkWood, true);
framed(backPart, -0.18, 1.81, -3.472, 0.89, 1.83, art.scroll, teal);
vase(backPart, -0.18, 0.32, -3.1, 0.18, 0.39, blue);
bouquet(backPart, -0.18, 0.68, -3.1, 0.73, 4);
let desk = table(studio, 1.59, 0.06, -1.64, 1.85, 0.78, 0.54);
book(desk, -0.13, 0.54, 0.02, 1.19);
vase(desk, 0.39, 0.54, -0.12, 0.063, 0.124, ink);
rod(desk, [0.34, 0.552, 0.15], [0.56, 0.553, 0.07], 0.014, navyColor());
function navyColor() {
  return 0x234567;
}
ring(desk, -0.61, 0.565, 0.02, 0.099, 0.012, bronze, "y");
rod(desk, [-0.68, 0.566, 0.08], [-0.82, 0.566, 0.22], 0.018, wood);
for (let k of [-1, 1]) rod(desk, [0.63, 0.558, -0.09], [0.64 + k * 0.064, 0.558, 0.14], 0.006, brass);
function deskLamp(p, x, y, z) {
  cyl(p, x, y + 0.019, z, 0.107, 0.038, bronze);
  tube(
    p,
    [
      [x, y, z],
      [x, y + 0.39, z],
      [x - 0.17, y + 0.46, z],
      [x - 0.18, y + 0.38, z],
    ],
    0.014,
    brass,
  );
  cyl(p, x - 0.18, y + 0.36, z, 0.151, 0.104, teal, 0.059);
  ell(p, x - 0.18, y + 0.3, z, 0.098, 0.02, 0.098, glow);
  halo(p, x - 0.18, y + 0.24, z, 0.55);
}
deskLamp(desk, 0.76, 0.545, -0.27);
framed(backPart, 1.57, 2.37, -3.46, 0.83, 1.04, art.sky);
framed(backPart, 2.36, 2.37, -3.46, 0.56, 0.78, art.moon);
let shelf = group(backPart, 1.88, 0.06, -3.14);
for (let k of [-1, 1]) box(shelf, k * 0.82, 0.69, 0, 0.065, 1.39, 0.51, timber);
for (let j = 0; j < 4; j++) {
  box(shelf, 0, 0.04 + j * 0.44, 0, 1.68, 0.052, 0.52, plank);
  if (j < 3)
    for (let i = 0; i < 18; i++) {
      let x = -0.74 + i * 0.086,
        h = rand(0.22, 0.38),
        y = 0.07 + 0.44 * j;
      box(shelf, x, y + h / 2, 0.07, 0.077, h, 0.32, pick([teal, clay, ink, wood, cream, 0x845b78]), true);
      box(shelf, x, y + 0.08, 0.232, 0.061, 0.016, 0.004, brass);
    }
}
ell(shelf, 0, 1.69, 0, 0.21, 0.21, 0.21, blue);
ring(shelf, 0, 1.69, 0, 0.231, 0.014, brass);
for (let i = 0; i < 11; i++) {
  let a = rand(0, 6),
    b = rand(-1, 1);
  ell(
    shelf,
    0.198 * cos(a) * cos(b),
    1.69 + 0.198 * sin(b),
    0.198 * sin(a) * cos(b),
    0.049,
    0.041,
    0.046,
    moss,
    0,
  );
}
