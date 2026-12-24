// The three gimbals share a meridian only once per ninety-second cycle.
const orb = group(studio, 0.14, 1.69, -0.4),
  flare = (t) => exp(-pow((mod(t - alignTime + 45, 90) - 45) / 0.49, 2)),
  night = (t) => cloud(t, -7.5, -5);
shadow(orb, 0, -1.63, 0, 2.7, 2.7);
for (let [y, r, h, c, r2] of [
  [-1.56, 0.52, 0.11, cedar, 0.52],
  [-1.49, 0.49, 0.04, brass, 0.48],
  [-1.4, 0.46, 0.16, teal, 0.33],
  [-1.21, 0.32, 0.28, darkWood, 0.2],
  [-1.03, 0.23, 0.1, brass, 0.33],
  [-0.96, 0.34, 0.04, bronze, 0.34],
])
  cyl(orb, 0, y, 0, r, h, c, r2, 48, true);
for (let i = 0; i < 16; i++) {
  let q = group(orb);
  q.rotation.y = (i * pi) / 8;
  let o = ell(q, 0, -1.36, 0.38, 0.043, 0.096, 0.016, i % 2 ? gold : 0x57b9bd);
  o.rotation.x = -0.66;
  rod(q, [0, -1.49, 0.482], [0, -1.09, 0.215], 0.009, brass);
}
for (let s of [-1, 1]) {
  tube(
    orb,
    [
      [0, -1, 0],
      [s * 0.53, -0.86, 0],
      [s * 0.89, -0.48, 0],
      [s * 0.964, 0, 0],
    ],
    0.044,
    bronze,
    30,
  );
  ell(orb, s * 0.96, 0, 0, 0.063, 0.063, 0.063, gold);
  rod(orb, [s * 0.97, 0, 0], [s * 0.89, 0, 0], 0.027, brass);
}
const coreMat = new T.ShaderMaterial({
  uniforms: { clock: clockU },
  vertexShader: `varying vec3 P,N,E;void main(){P=position;N=normalMatrix*normal;vec4 v=modelViewMatrix*vec4(position,1.);E=-v.xyz;gl_Position=projectionMatrix*v;}`,
  fragmentShader: `varying vec3 P,N,E;uniform float clock;${noiseShader}
void main(){float t=clock;vec3 p=normalize(P);vec2 q=vec2(atan(p.x,p.z)*1.91-.16*t,asin(p.y)*4.2);float n=noise(q*.77+t*.08);q.y+=1.4*n+.38*sin(q.x*1.5+t*.38);float a=noise(q*vec2(1.2,4.)-t*.13);float h=noise(q*2.4+vec2(a,.1*t));float v=.52*a+.48*h;float rim=pow(1.-max(0.,dot(normalize(N),normalize(E))),2.2);vec3 c=mix(vec3(.012,.047,.36),vec3(.015,.64,1.5),smoothstep(.24,.7,v));c+=step(.57,v)*vec3(.08,.42,.42)+smoothstep(.69,.75,v)*vec3(.9,.86,.39);c+=.55*vec3(.17,.77,1.)*smoothstep(.92,1.,sin(v*35.));c+=vec3(.38,1.,1.4)*rim;c+=vec3(.52,.64,.46)*exp(-pow(abs(mod(t-60.4+45.,90.)-45.)*2.,2.));c+=step(.997,hash21(floor(q*32.)))*3.;gl_FragColor=vec4(c,1.);}`,
});
const globe = loose(orb);
mesh(globe, new T.SphereGeometry(0.385, 64, 42), coreMat);
motions.push((t) => (globe.rotation.y = 0.08 * t));
const aura = halo(orb, 0, 0, 0.14, 2.5, 0x31afff, 0.51),
  ice = add(orb, new T.PointLight(0x50bbff, 6, 4), 0, 0, 0.16),
  amberLight = add(orb, new T.PointLight(0xffbd58, 2, 3), 0, -0.57, 0.27);
motions.push((t) => {
  ice.intensity = 5 + night(t) * 7 + flare(t) * 21 + sin(t * 1.32);
  amberLight.intensity = 1.7 + flare(t) * 11;
  aura.material.opacity = 0.4 + 0.21 * night(t) + flare(t) * 0.24;
});
for (let i = 0; i < 4; i++) {
  let g = mobile(orb),
    r = 0.91 - i * 0.125;
  ring(g, 0, 0, 0, r, 0.022, brass, "z", 96);
  ring(g, 0, 0, 0, r - 0.033, 0.006, gold, "z", 96);
  for (let j = 0; j < 120; j++) {
    let a = (j * tau) / 120,
      q = group(g, r * cos(a), r * sin(a), 0);
    q.rotation.z = a;
    box(q, -0.012, 0, 0.018, j % 5 ? 0.014 : 0.044, 0.004, 0.005, j % 5 ? cream : glow);
    if (j % 10 === 0) {
      box(q, 0.002, 0, 0.025, 0.042, 0.042, 0.008, bronze).rotation.z = pi / 4;
      ell(q, 0, 0, 0.031, 0.012, 0.012, 0.006, starLight, 0);
      for (let k = 0; k < 3; k++)
        ell(q, 0.042 + 0.009 * sin(k * 4 + j), 0.025 * k, 0.012, 0.005, 0.005, 0.005, glow, 0);
    }
  }
  let moon = mobile(g);
  ell(moon, r, 0, 0, 0.071, 0.071, 0.071, [orange, 0x6dd6df, cream, rose][i]);
  ring(moon, r, 0, 0, 0.088, 0.009, gold, "y");
  halo(moon, r, 0, 0, 0.25, 0xffc148, 0.6);
  motions.push((t) => {
    let u = ((t - alignTime) * tau) / 90;
    g.rotation.set(
      [0, 1, -2, 3][i] * u,
      0.06 * sin(u) + [0, 1, 1, -1][i] * u,
      i * 0.7 + u * (i % 2 ? -1 : 1),
      "YXZ",
    );
    moon.rotation.z = u * (i + 2) + i * 1.8;
  });
}
function sparkField(p, n, color, size, move) {
  let geo = new T.BufferGeometry(),
    a = new T.BufferAttribute(new Float32Array(n * 3), 3);
  geo.setAttribute("position", a);
  let o = add(
    p,
    new T.Points(
      geo,
      new T.PointsMaterial({
        color,
        size,
        map: radial,
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    ),
  );
  o.frustumCulled = false;
  let seeds = Array.from({ length: n }, () => [rand(), rand(), rand(), rand()]);
  motions.push((t) => {
    for (let i = 0; i < n; i++) a.setXYZ(i, ...move(t, ...seeds[i]));
    a.needsUpdate = true;
  });
  return o;
}
sparkField(orb, 130, 0xffdf81, 0.045, (t, a, b, c) => [
  cos(a * tau + t * 0.19) * (0.46 + b * 0.72),
  1.9 * c - 0.86 + 0.14 * sin(t + b * 32),
  sin(a * tau + t * 0.19) * (0.46 + b * 0.72),
]);
let burst = sparkField(orb, 210, 0xfff4bb, 0.085, (t, a, b, c) => {
  let u = clamp(mod(t - alignTime, 90) / 2.2),
    r = 0.38 + (1.22 + 0.45 * b) * (1 - (1 - u) ** 3);
  return [cos(a * tau) * r, sin(a * tau) * r, (c - 0.5) * u];
});
motions.push((t) => (burst.material.opacity = 1 - ease(mod(t - alignTime, 90), 0.21, 2.2)));
let cast = flat(0x86dcff, 0.4);
cast.blending = T.AdditiveBlending;
for (let k = 0; k < 3; k++) {
  let q = mobile(k === 2 ? roofPart : backPart);
  let pts = [
    [0, 0],
    [0.33, 0.32],
    [0.64, 0.19],
    [0.77, -0.18],
    [1.21, -0.29],
    [1.45, -0.07],
    [1.85, 0.02],
  ];
  pts.forEach(([x, y], i) => {
    ell(q, x, y, 0, 0.024, 0.024, 0.009, cast);
    if (i) rod(q, [x, y, 0], [...pts[i - 1], 0], 0.003, cast);
  });
  motions.push((t) => {
    cast.opacity = 0.14 + 0.65 * night(t) + 0.2 * flare(t);
    q.position.set(
      -3.24 + k * 1.69 + 0.15 * sin(t * 0.14),
      k === 2 ? 4.27 : 2.94 + 0.17 * cos(t * 0.21 + k),
      k === 2 ? -1.72 : -3.39,
    );
    q.rotation.set(k === 2 ? 1.3 : 0, 0, 0.27 * sin(t * 0.09 + k));
  });
}
let toolsBench = table(studio, -0.88, 0.062, -0.68, 0.55, 0.69, 0.39);
for (let h of [0.4, 0.82]) cyl(toolsBench, 0, h, -0.17, 0.104, 0.023, wood);
for (let s of [-1, 1]) {
  rod(toolsBench, [s * 0.09, 0.4, -0.17], [s * 0.09, 0.82, -0.17], 0.009, brass);
  cyl(toolsBench, 0, 0.61 + s * 0.098, -0.17, s === 1 ? 0.006 : 0.082, 0.19, glass, s === 1 ? 0.082 : 0.006);
  cyl(toolsBench, 0, 0.61 + s * 0.072, -0.17, s === 1 ? 0.003 : 0.049, 0.136, hot, s === 1 ? 0.03 : 0.003);
}
ring(toolsBench, 0, 0.68, 0.13, 0.23, 0.017, brass, "z", 24, 1.18).rotation.z = -2.15;
for (let x of [-0.13, 0.13]) rod(toolsBench, [0, 0.68, 0.13], [x, 0.49, 0.13], 0.012, bronze);
rod(toolsBench, [-0.09, 0.66, 0.13], [0.18, 0.72, 0.13], 0.029, teal);
cyl(studio, -0.83, 0.08, -0.06, 0.215, 0.027, brass);
for (let i = 1; i < 5; i++) ring(studio, -0.83, 0.095, -0.06, i * 0.044, 0.005, ink, "y");
rod(studio, [-0.98, 0.1, -0.13], [-0.68, 0.1, 0.01], 0.01, cream);
let planets = mobile(studio, 1.68, 3.38, -1.99);
cyl(planets, 0, 0.19, 0, 0.016, 0.48, brass);
ell(planets, 0, -0.17, 0, 0.13, 0.13, 0.13, glow);
for (let i = 0; i < 7; i++) {
  let q = group(planets);
  q.rotation.y = 2.4 * i;
  let r = 0.22 + 0.093 * i,
    h = 0.22 + 0.13 * sin(i);
  rod(q, [0, 0, 0], [r, 0, 0], 0.008, brass);
  rod(q, [r, 0, 0], [r, -h, 0], 0.004, brass);
  let s = 0.035 + 0.04 * (i % 3);
  ell(q, r, -h, 0, s, s, s, [grey, orange, blue, clay, cream, gold, teal][i]);
  if (i === 5) ring(q, r, -h, 0, s * 1.42, 0.011, gold, "y");
}
motions.push((t) => (planets.rotation.y = t * 0.12));
let dial = group(backPart, 0.57, 2.01, -3.36);
box(dial, 0, -0.18, 0, 0.43, 0.97, 0.18, darkWood, true);
ring(dial, 0, 0.17, 0.11, 0.235, 0.034, brass);
ell(dial, 0, 0.17, 0.107, 0.23, 0.23, 0.014, cream);
for (let i = 0; i < 12; i++) {
  let a = (i * pi) / 6;
  ell(dial, 0.18 * cos(a), 0.17 + 0.18 * sin(a), 0.126, 0.012, 0.012, 0.004, ink);
}
for (let p of [
  [0.096, 0.23, 0.13],
  [-0.079, 0.29, 0.13],
])
  rod(dial, [0, 0.17, 0.13], p, 0.008, ink);
let pend = mobile(dial, 0, -0.11, 0.11);
cyl(pend, 0, -0.16, 0, 0.009, 0.32, gold);
ell(pend, 0, -0.35, 0, 0.081, 0.081, 0.016, brass);
motions.push((t) => (pend.rotation.z = 0.28 * sin(pi * t)));
let cabinet = group(studio, -3.17, 0.061, -1.43);
cabinet.rotation.y = pi / 2;
box(cabinet, 0, 0.386, 0, 1.94, 0.772, 0.52, darkWood, true);
for (let i = -1; i <= 1; i++)
  for (let j = 0; j < 2; j++) {
    let q = group(cabinet, i * 0.62, 0.23 + j * 0.33, 0.269);
    box(q, 0, 0, 0, 0.61, 0.316, 0.02, timber, true);
    ring(q, 0, 0.04, 0.027, 0.034, 0.009, brass);
    for (let k = 0; k < 7; k++)
      ell(q, 0.2 + 0.035 * cos(k * 0.9), -0.079 + 0.035 * sin(k * 0.9), 0.014, 0.018, 0.009, 0.003, gold, 0);
  }
deskLamp(cabinet, -0.77, 0.78, 0);
box(cabinet, 0.48, 0.95, 0, 0.55, 0.35, 0.24, oak, true);
for (let i = 0; i < 10; i++) box(cabinet, 0.34 + i * 0.02, 0.95, 0.125, 0.011, 0.27, 0.01, ink);
for (let y of [0.89, 1.02]) ell(cabinet, 0.65, y, 0.133, 0.037, 0.037, 0.02, cream);
box(cabinet, -0.26, 0.885, 0, 0.32, 0.21, 0.14, ink, true);
box(cabinet, -0.26, 0.979, 0, 0.32, 0.042, 0.15, grey);
rod(cabinet, [-0.26, 0.88, 0.07], [-0.26, 0.88, 0.17], 0.078, slate);
ring(cabinet, -0.26, 0.88, 0.171, 0.065, 0.009, brass);
vase(cabinet, 0.03, 0.78, -0.06, 0.089, 0.27, white);
for (let i = 0; i < 3; i++) {
  pot(studio, 2.47, 0.061, i * 0.44 - 0.63, 0.19, 0.29);
  tuft(studio, 2.47, 0.35, i * 0.44 - 0.63, 0.56, leaf, 19);
}
vase(backPart, -0.2, 0.3, -3.1, 0.16, 0.4, teal);
branch(
  backPart,
  [
    [-0.2, 0.68, -3.1],
    [-0.05, 1, -3.13],
    [0.22, 1.31, -3.1],
  ],
  0.019,
);
cluster(backPart, 0.1, 1.23, -3.1, 0.23, 0.19, 0.14, "maple", 1, 0.33);
for (let i = 0; i < 2; i++) {
  let q = group(backPart, -3.44, 1.63, -0.27 + i * 0.61);
  q.rotation.y = pi / 2;
  ring(q, 0, 0, 0, 0.112, 0.016, wood);
  box(q, 0, -0.44, 0, i ? 0.14 : 0.41, 0.79, 0.035, i ? red : teal);
  for (let j = 0; j < 11; j++)
    ell(
      q,
      rand(-0.13, 0.13) * (i ? 0.4 : 1),
      rand(-0.81, -0.22),
      0.02,
      0.019,
      0.012,
      0.004,
      i ? cream : pick(flowerColors),
      0,
    );
}
let lamp = group(studio, -3.17, 0.06, -2.95);
box(lamp, 0, 0.47, 0, 0.34, 0.78, 0.34, glow);
for (let x of [-0.18, 0.18]) for (let z of [-0.18, 0.18]) box(lamp, x, 0.45, z, 0.029, 0.9, 0.029, cedar);
for (let y of [0.1, 0.85]) box(lamp, 0, y, 0, 0.41, 0.044, 0.41, wood);
halo(lamp, 0, 0.51, 0.21, 1.25);
