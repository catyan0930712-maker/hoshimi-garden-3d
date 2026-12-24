// The dark outer roof strips frame the studio cutaway.
for (let side of [-1, 1]) {
  let width = side < 0 ? 0.94 : 0.8,
    x = side * (4.15 - width / 2),
    q = group(roofPart, x, roofTop, 0.86);
  q.rotation.x = Math.atan(1.35 / 3.51);
  box(q, 0, -0.054, 1.89, width, 0.111, 3.78, roofBlue, true);
  for (let k = 0; k < 5; k++)
    rod(q, [((k - 2) * width) / 5, 0, 0], [((k - 2) * width) / 5, 0, 3.78], 0.04, slate);
  for (let k = 0; k < 13; k++) box(q, 0, 0.026, 0.29 * k, width, 0.029, 0.032, 0x676578);
  box(q, -side * width * 0.5, -0.058, 1.89, 0.065, 0.126, 3.78, oak, true);
}
for (let z of [-3.44, -2.48, -1.53, -0.58, 0.37, 1.32, 2.27, 3.11])
  box(studio, -3.64, 1.79, z, 0.089, 3.56, 0.075, wood);
for (let z of [-1.54, 0.37, 2.24]) {
  let q = group(studio, -3.67, 1.89, z);
  q.rotation.y = pi / 2;
  lattice(q, 0, 0, 0, 1.86, 2.58, cedar, z < 0 ? ricePaper : glass, 5, 7);
}
for (let i = 0; i < 3; i++) {
  let q = group(studio, -3.48 + i * 0.073, 0.075, -0.79 + i * 0.24);
  q.rotation.z = -0.14;
  box(q, 0, 0.53, 0, 0.06, 1.07, 0.67, oak, true);
  box(q, 0.035, 0.53, 0, 0.022, 0.98, 0.59, paper);
}
for (let i = 0; i < 6; i++)
  cyl(studio, -3.26 + rand(-0.08, 0.08), 0.45, 0.09 + 0.057 * i, 0.044, rand(0.76, 1.04), paper);
for (let [x, z, w, d] of [
  [0.1, 1.78, 2.42, 1.47],
  [1.41, 1.83, 0.95, 0.79],
  [-2.52, 1.62, 1.44, 1.07],
  [1.59, -1.64, 2.27, 1.29],
  [-2.69, 3.79, 2.6, 0.96],
  [1.82, 0.96, 0.77, 0.77],
])
  shadow(studio, x, z > 3 ? 0 : 0.057, z, w, d);
for (let [x, z] of [
  [-0.19, 1.01],
  [0.27, 2.53],
  [1.41, 1.83],
  [-1.08, 1.72],
]) {
  for (let k = 0; k < 4; k++) {
    let q = group(studio, x, 0.168, z);
    q.rotation.y = (k * pi) / 2;
    for (let i = 0; i < 15; i++) box(q, (i - 7) * 0.034, 0, 0.227, 0.018, 0.004, 0.004, gold);
  }
}
let fruitBowl = group(tea, -0.25, 0.397, -0.23);
cyl(fruitBowl, 0, 0.045, 0, 0.117, 0.081, oak, 0.172);
for (let j = 0; j < 4; j++) ring(fruitBowl, 0, 0.023 + 0.021 * j, 0, 0.13 + j * 0.014, 0.007, gold, "y");
for (let i = 0; i < 6; i++) {
  let a = (i * tau) / 5,
    x = i === 5 ? 0 : 0.095 * cos(a),
    z = i === 5 ? 0 : 0.095 * sin(a),
    y = i === 5 ? 0.177 : 0.11;
  ell(fruitBowl, x, y, z, 0.063, 0.055, 0.063, orange);
  ell(fruitBowl, x, y + 0.054, z, 0.011, 0.006, 0.011, leaf);
}
for (let h of [0.469, 0.502])
  slab(
    tea,
    [
      [0.039, 0.11],
      [0.221, 0.16],
      [0.173, 0.239],
    ],
    h,
    0.011,
    cream,
  );
for (let j = 0; j < 5; j++) ell(tea, 0.173 + j * 0.009, 0.551, 0.223 - j * 0.018, 0.014, 0.012, 0.013, paper);
for (let i = 0; i < 15; i++) {
  let x = rand(-0.72, 0.45),
    z = rand(-0.12, 0.27);
  box(paints, x, 0.016, z, 0.022, 0.004, 0.009, cream).rotation.y = rand(0, pi);
}
for (let i = 0; i < 6; i++) {
  let x = -0.25 + 0.073 * i;
  rod(paints, [x, 0.219, 0.112], [x + 0.022, 0.229, -0.068], 0.024, white, 0.032);
  rod(paints, [x, 0.219, 0.112], [x, 0.219, 0.15], 0.014, flowerColors[i]);
  rod(paints, [x + 0.004, 0.223, 0.061], [x + 0.013, 0.224, 0.021], 0.028, flowerColors[i]);
}
for (let i = 0; i < 2; i++) rod(desk, [0.28, 0.566, 0.21], [0.21 + i * 0.15, 0.566, -0.01], 0.006, brass);
for (let i = 0; i < 7; i++) {
  let x = -0.81 + i * 0.253;
  rod(flowers, [x, 0.022, 0.38], [x + 0.16, 0.021, 0.47], 0.005, leaf);
  ell(flowers, x + 0.066, 0.023, 0.395, 0.046, 0.004, 0.018, leaf);
}
for (let i = 0; i < 11; i++) {
  let up = i < 6,
    x = up ? -0.81 + i * 0.31 : -0.88 + (i - 6) * 0.41,
    z = up ? -0.095 : 0.43,
    y = up ? 0.743 : 0;
  ring(flowers, x, y + 0.032, z, 0.106, 0.008, bronze, "y");
  ring(flowers, x, y + 0.17, z, 0.125, 0.005, bronze, "y");
  if (i % 2 === 0) label(flowers, x, y + 0.174, z + 0.132, 0.107, 0.059, ["花", "秋桜", "星見"][i % 3]);
}
for (let [x, z, w, d] of [
  [-8.1, -4.5, 10, 9],
  [7.3, -8.43, 6, 5],
  [-1.21, -2.7, 3, 1.6],
  [-8, 10.91, 4, 1.8],
  [-9.99, 6.82, 2.2, 2.1],
  [0.71, 2.84, 4.01, 1.72],
  [-9.8, 1.36, 2.8, 2.1],
  [-5.51, 1.36, 2.85, 2.11],
  [4.46, 1.77, 3, 0.79],
])
  shadow(world, x, z < -7 ? hill : 0.023, z, w, d);
// A fringe of azalea, nandina, bracken and moss softens the square edges.
function shrubs(x, y, z, s, type) {
  shadow(world, x, y + 0.014, z, 2.4 * s, 1.73 * s);
  for (let j = 0; j < 6; j++) {
    let a = j * 2.4,
      dx = 0.39 * s * cos(a),
      dz = 0.34 * s * sin(a),
      h = s * rand(0.28, 0.61);
    rod(world, [x, y, z], [x + dx, y + h, z + dz], s * 0.026, bark, 0.009);
    cluster(world, x + dx, y + h, z + dz, s * 0.45, s * 0.35, s * 0.36, type, (j % 3) - 1, 0.48);
  }
  for (let i = 0; i < 9; i++) {
    let a = i * 2.4;
    tuft(
      world,
      x + s * 0.59 * cos(a),
      y,
      z + s * 0.54 * sin(a),
      s * rand(0.17, 0.43),
      pick([leaf, bamboo, moss]),
      6,
    );
  }
}
for (let [x, z, s] of [
  [-11.23, 5.1, 0.93],
  [-11.1, 8, 1.11],
  [-10.26, 9.87, 0.68],
  [-5.17, 10.37, 0.78],
  [-6.24, 9.61, 0.61],
  [-3.83, 4.09, 0.68],
  [-2.69, 4.37, 0.45],
  [-3.52, 1.94, 0.52],
  [-3.45, -1.81, 0.83],
  [-2.67, -3.64, 0.72],
  [0.17, -3.67, 0.77],
  [1.38, -3.45, 0.59],
  [3.86, -2.44, 0.59],
  [4.83, 0.08, 0.64],
  [9.94, -3.77, 1.15],
  [11.08, -2.33, 1.02],
  [10.43, -0.87, 1.34],
  [11.05, 1.07, 0.86],
  [9.86, 4.97, 0.61],
  [11.08, 6.13, 1.15],
  [10.24, 7.31, 0.94],
  [11.22, 8.35, 0.65],
  [9.85, 11.14, 0.85],
  [4.39, 4.79, 0.45],
  [-10.64, 3.72, 0.57],
])
  shrubs(x, 0.01, z, s, pick(["green", "green", "maple", "green", "fire"]));
for (let i = 0; i < 15; i++) shrubs(-1.89 + i * 0.91, hill, -10.88, rand(0.55, 1.16), "green");
for (let i = 0; i < 440; i++) {
  let x = rand(-11.84, 11.84),
    z = rand(-4.17, 11.86);
  if (
    hypot(x - 0.12, z - 9.38) < 4.45 ||
    abs(x - streamX(z)) < 0.76 ||
    abs(x - axis) < 1.97 ||
    (x < -4 && x > -9.06) ||
    (x < -3.7 && z < 2)
  )
    continue;
  tuft(world, x, 0.01, z, rand(0.09, 0.24), pick([leaf, moss, bamboo]), 6);
  if (i % 2) fallen(world, x, 0.026, z, 0.14);
}
for (let i = 0; i < 160; i++) {
  let x = axis + pick([-1, 1]) * rand(0.66, 1.66),
    z = rand(2.42, 11.96);
  fallen(world, x, 0.092, z, rand(0.08, 0.19), pick(["maple", "maple", "fan"]));
}
for (let i = 0; i < 66; i++) {
  let x = rand(-11.88, -9.37),
    z = rand(2.9, 11.86);
  fallen(world, x, 0.033, z, 0.17);
}
for (let i = 0; i < 45; i++) {
  let a = rand(0, tau),
    r = rand(1.9, 3.79),
    x = pondX + r * cos(a),
    z = pondZ + r * sin(a);
  if (z < 11.95 && (a < tau + sliceA || a > tau + sliceB))
    fallen(world, x, 0.111, z, rand(0.08, 0.16), pick(["maple", "fan"]));
}
for (let [x, z] of [
  [-10.69, 9.31],
  [10.66, 9.92],
  [10.85, 2.59],
  [4.76, -2.85],
  [-11.48, 2.75],
])
  for (let i = 0; i < 6; i++) {
    let a = i * 2.4;
    branch(
      world,
      [
        [x, 0.42, z],
        [x + 0.27 * cos(a), 0.14, z + 0.27 * sin(a)],
        [clamp(x + 0.79 * cos(a), -11.99, 11.99), 0.012, z + 0.79 * sin(a)],
      ],
      0.084,
      bark,
      0.013,
    );
  }
for (let i = 0; i < 12; i++) {
  let x = rand(-11.23, -4.16),
    z = rand(-11.54, -9.6);
  shrubs(x, 0, z, 0.89, "green");
}
for (let i = 0; i < 46; i++) {
  let a = rand(0.16, pi - 0.16),
    r = rand(1.3, 3.72),
    x = pondX + r * cos(a),
    z = pondZ + r * sin(a);
  if (z > 11.87) continue;
  let y = rand(-1.8, -0.47);
  ell(world, x, y, z, 0.027, 0.027, 0.027, glass);
  ell(world, x + 0.009, y + 0.012, z + 0.018, 0.007, 0.006, 0.005, starLight, 0);
}

for (let j = 0; j < 3; j++)
  for (let i = 0; i < 6; i++) {
    let q = foxModel(
      world,
      10.81 + (i - 2.5) * 0.207,
      hill + 0.14 * (j + 1),
      -9.29 - j * 0.19,
      rand(0.19, 0.27),
      white,
      false,
    );
    q.rotation.y = rand(-0.3, 0.3);
  }
let stool = group(world, -3.71, 0.014, 10.74);
stool.rotation.y = 0.4;
for (let s of [-1, 1])
  for (let k of [-1, 1]) rod(stool, [s * 0.31, 0, k * 0.19], [-s * 0.31, 0.49, k * 0.19], 0.029, wood);
box(stool, 0, 0.48, 0, 0.68, 0.052, 0.49, 0xecc18a, true);
book(stool, -0.043, 0.52, 0, 0.81);
for (let i = 0; i < 3; i++)
  rod(stool, [0.21 + i * 0.032, 0.514, -0.17], [0.23 + i * 0.032, 0.514, 0.16], 0.007, [red, blue, wood][i]);
stoneLamp(world, -3.93, 0.01, 8.94, 0.53, true);
for (let [x, z] of [
  [-3.65, 9.98],
  [-3.44, 11.48],
  [-2.13, 5.31],
  [-1.66, 4.89],
])
  rock(world, x, 0, z, 0.34, 0.23, 0.29);
for (let i = 0; i < 6; i++) {
  let q = group(world, -3.5 + i * 1.39, -1.96, 11.977);
  for (let j = 0; j < 11; j++)
    ell(q, rand(-0.53, 0.53), rand(-0.18, -0.05), 0, 0.029, 0.016, 0.031, bronze, 0);
}
for (let i = 0; i < 33; i++) {
  let a = rand(-0.62, -0.14),
    r = rand(0.8, 3.81),
    [x, z] = polar(r, a);
  ell(world, x + sliceX, 0.31, z + sliceZ, 0.018, 0.007, 0.016, foam, 0);
}
// A second planar reflection is confined to the flower stall window.
const paneRT = new T.WebGLRenderTarget(512, 288),
  paneVP = new T.Matrix4(),
  paneCam = new T.PerspectiveCamera(),
  paneZ = -1.367;
let paneMat = new T.ShaderMaterial({
  uniforms: { pic: { value: paneRT.texture }, vp: { value: paneVP } },
  transparent: true,
  depthWrite: false,
  side: T.FrontSide,
  vertexShader: `uniform mat4 vp;varying vec4 q;void main(){vec4 p=modelMatrix*vec4(position,1.);q=vp*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader: `uniform sampler2D pic;varying vec4 q;void main(){vec2 uv=q.xy/q.w*.5+.5;vec3 c=texture2D(pic,uv).rgb;gl_FragColor=vec4(c*vec3(.87,.93,.99),.36);}`,
});
const pane = plane(effects, -10.61, 2.88, paneZ, 1.237, 2.21, paneMat);
pane.renderOrder = 8;
function paintPane() {
  let p = camera.position;
  pane.visible = false;
  if (
    !frontPart.visible ||
    p.z <= paneZ ||
    p.distanceTo(pane.position) > 8 ||
    !frustum.intersectsObject(pane)
  )
    return;
  paneCam.position.copy(p);
  paneCam.position.z = 2 * paneZ - p.z;
  let d = camera.getWorldDirection(V());
  d.z *= -1;
  paneCam.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
  paneCam.up.z *= -1;
  paneCam.lookAt(paneCam.position.clone().add(d));
  paneCam.projectionMatrix.copy(camera.projectionMatrix);
  paneCam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  paneCam.updateMatrixWorld();
  paneVP.multiplyMatrices(paneCam.projectionMatrix, paneCam.matrixWorldInverse);
  water.visible = false;
  renderer.clippingPlanes = [new T.Plane(V(0, 0, 1), -paneZ - 0.034)];
  sky.position.copy(paneCam.position);
  renderer.setRenderTarget(paneRT);
  renderer.render(scene, paneCam);
  renderer.clippingPlanes = [];
  water.visible = true;
  pane.visible = true;
}
