const waterY = 0.085,
  bedY = -1.96;
const reflection = new T.WebGLRenderTarget(1024, 576, { type: T.HalfFloatType }),
  mirrorCam = new T.PerspectiveCamera(),
  mirrorVP = new T.Matrix4(),
  clipPlane = new T.Plane(V(0, 1, 0), -waterY + 0.018);
const noiseShader = `
float hash21(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);}
`;
const poolMat = new T.ShaderMaterial({
  uniforms: { t: clockU, mirror: { value: reflection.texture }, vp: { value: mirrorVP } },
  side: T.DoubleSide,
  transparent: true,
  depthWrite: false,
  vertexShader: `varying vec3 P;uniform float t;void main(){P=(modelMatrix*vec4(position,1.)).xyz;P.y+=.012*sin(t*1.5+P.x*3.3)*sin(P.z*4.-t);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
  fragmentShader: `varying vec3 P;uniform float t;uniform mat4 vp;uniform sampler2D mirror;${noiseShader}
void main(){vec2 p=P.xz;float u=mod(t+.154*p.x+.05*p.y,30.);float gust=smoothstep(11.,12.45,u)*(1.-smoothstep(13.1,16.6,u));vec2 q=p*vec2(2.1,6.4);float a=noise(q+vec2(.47*t,sin(t+p.x))),b=noise(q*1.7-vec2(.29*t,t*.72)),n=.57*a+.43*b+.12*gust*noise(q*4.+t);vec4 pr=vp*vec4(P.x,.085,P.z,1.);vec2 uv=pr.xy/pr.w*.5+.5+vec2(a-.5,floor(n*11.)/11.-.42)*vec2(.012,.046);
vec3 r=texture2D(mirror,clamp(uv,.001,.999)).rgb;float l=dot(r,vec3(.23,.61,.16));vec3 col=mix(vec3(.014,.24,.46),vec3(.027,.69,.8),.52+.24*sin(.86*p.x+.4*p.y)+.16*floor(n*4.)/3.);
vec3 refl=l<.13?vec3(.018,.15,.26):l<.37?vec3(.045,.36,.48):l<.66?vec3(.32,.68,.66):vec3(.8,.98,.94);if(r.r>r.b*1.5)refl=mix(refl,vec3(.87,.54,.21),.43);
float f=pow(1.-abs(normalize(cameraPosition-P).y),2.);col=mix(col,refl,.24+.36*f);float spark=step(.778,n+.05*noise(q*5.));col+=vec3(.8,.77,.51)*spark;if(n>.67)col+=vec3(.10,.18,.20);
gl_FragColor=vec4(col,.47+.22*f+.4*spark);
#include <colorspace_fragment>
}`,
});
const sliceMat = new T.ShaderMaterial({
  uniforms: { t: clockU },
  side: T.DoubleSide,
  transparent: true,
  depthWrite: false,
  vertexShader:
    "varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",
  fragmentShader: `varying vec3 P;uniform float t;${noiseShader}void main(){float d=clamp(-P.y*.52,0.,1.);float n=noise(vec2(P.x*2.5+P.z+sin(P.y*2.+t),P.y+t*.2));vec3 c=mix(vec3(.035,.72,.9),vec3(.012,.21,.47),d)+vec3(.04,.14,.16)*n;if(P.y>.052&&P.y<.09)c+=.54;gl_FragColor=vec4(c,.32+.13*d);
#include <colorspace_fragment>
}`,
});
const pastry = stoneTex("#dc8c32"),
  custard = stoneTex("#ffcf65"),
  foam = flat(0xd8ffff, 0.76),
  silver = new T.MeshPhongMaterial({
    color: 0xd9e0ec,
    specular: 0xffffff,
    shininess: 84,
    side: T.DoubleSide,
  });
const sliceX = 0.68,
  sliceZ = -0.01,
  sliceY = 0.2;
function scallop(a) {
  return radius - 0.115 + 0.118 * cos(42 * a);
}
function outerPts(a, b) {
  let n = Math.ceil((b - a) * 53);
  return Array.from({ length: n + 1 }, (_, i) => {
    let u = lerp(a, b, i / n);
    return polar(scallop(u), u);
  });
}
const leftEnd = pi - cutAngle,
  rightEnd = cutAngle;
function tart(part) {
  let dx = part ? sliceX : 0,
    dz = part ? sliceZ : 0,
    dy = part ? sliceY : 0,
    g = group(world, dx, dy, dz),
    w = group(water, dx, dy, dz),
    runs = part
      ? [[sliceA, sliceB]]
      : [
          [sliceB, rightEnd],
          [leftEnd, tau + sliceA],
        ];
  let all = [[pondX, pondZ]],
    inner = [[pondX, pondZ]];
  for (let [a, b] of runs) {
    let rim = outerPts(a, b),
      inside = arc(3.91, a, b, rim.length - 1);
    all.push(...rim);
    inner.push(...inside);
    for (let i = 1; i < rim.length; i++) {
      let [x, z] = rim[i - 1],
        [X, Z] = rim[i],
        [u, v] = inside[i - 1],
        [U, V] = inside[i],
        angle = lerp(a, b, (i - 0.5) / (rim.length - 1)),
        h = 0.34 + 0.044 * cos(42 * angle);
      if (!part && angle > tau + upperL && angle < tau + upperR) continue;
      quad(g, [x, bedY, z], [X, bedY, Z], [X, h, Z], [x, h, z], pastry);
      quad(g, [u, bedY, v], [u, h - 0.035, v], [U, h - 0.035, V], [U, bedY, V], custard);
      quad(g, [x, h, z], [X, h, Z], [U, h - 0.035, V], [u, h - 0.035, v], custard);
      if (i % 2 === 0) ell(g, (x + u) * 0.5, h - 0.018, (v + z) * 0.5, 0.148, 0.067, 0.138, 0xf1ac40, 2);
      if (i % 3 === 0) ell(g, x, h, z, 0.036, 0.034, 0.036, 0xffda75, 0);
    }
    for (let i = 0; i < Math.ceil((b - a) * 19); i++) {
      let a0 = rand(a, b),
        [x, z] = polar(scallop(a0) + rand(0.06, 0.17), a0);
      if (z < 11.97) ell(g, x, 0.03, z, 0.042, 0.032, 0.032, pick([gold, 0xffc855, 0xa9662e]), 0);
    }
  }
  slab(g, all, bedY - 0.28, 0.26, pastry);
  slab(g, all, bedY - 0.022, 0.069, custard);
  let floor = slab(g, inner, bedY + 0.044, 0.021, 0x228ba5);
  let top = mesh(w, new T.ShapeGeometry(polygon(inner.map(([x, z]) => [x, -z]))), poolMat, 0, waterY, 0);
  top.rotation.x = -pi / 2;
  top.renderOrder = 4;
  function face(a, b) {
    let [x, z] = a,
      [u, v] = b;
    quad(
      w,
      [x, bedY + 0.064, z],
      [u, bedY + 0.064, v],
      [u, waterY, v],
      [x, waterY, z],
      sliceMat,
    ).renderOrder = 5;
    rod(g, [x, waterY, z], [u, waterY, v], 0.013, foam);
  }
  face([pondX, pondZ], polar(3.91, sliceA));
  face([pondX, pondZ], polar(3.91, sliceB));
  for (let a of [sliceA, sliceB]) {
    let [x, z] = polar(3.91, a),
      [u, v] = polar(scallop(a), a);
    quad(g, [x, bedY, z], [u, bedY, v], [u, 0.34, v], [x, 0.31, z], custard);
  }
  if (!part) {
    let x = pondX + sqrt(3.91 ** 2 - (12 - pondZ) ** 2),
      l = 2 * pondX - x;
    face([l, 12.007], [x, 12.007]);
    for (let k of [-1, 1]) {
      let a = k > 0 ? rightEnd : leftEnd,
        [u, v] = polar(3.91, a),
        [X, Z] = polar(scallop(a), a),
        q = k > 0 ? x : l;
      quad(g, [q, bedY, 12], [X, bedY, Z], [X, 0.32, Z], [q, 0.32, 12], custard);
      quad(w, [q, bedY, 12], [u, bedY, v], [u, waterY, v], [q, waterY, 12], sliceMat).renderOrder = 5;
    }
  }
}
tart(false);
tart(true);
// Keep the front chord filled all the way to the cut glass edge.
const frontHalf = sqrt(3.91 ** 2 - (12 - pondZ) ** 2),
  frontIn = polar(3.91, rightEnd);
quad(
  water,
  [2 * pondX - frontIn[0], waterY, frontIn[1]],
  [frontIn[0], waterY, frontIn[1]],
  [pondX + frontHalf, waterY, 12],
  [pondX - frontHalf, waterY, 12],
  poolMat,
).renderOrder = 4;
box(world, pondX, bedY - 0.12, 11.89, 2 * frontHalf, 0.24, 0.24, custard, true);
let serverTop = 0.025;
slab(
  world,
  [
    [0.58, 9.32],
    [3.93, 6.9],
    [4.68, 8.87],
  ],
  bedY - 0.14,
  0.069,
  silver,
);
tube(
  world,
  [
    [4.22, bedY - 0.11, 7.84],
    [4.93, -1.71, 7.73],
    [5.31, 0.26, 7.61],
    [5.96, 0.34, 7.48],
    [6.92, 0.26, 7.29],
  ],
  0.066,
  silver,
  32,
);
rod(world, [5.85, 0.34, 7.5], [6.96, 0.26, 7.29], 0.113, silver, 0.16, 12);
const limeFace = painted(256, 256, (c) => {
  c.fillStyle = "#a6c935";
  c.fillRect(0, 0, 256, 256);
  c.fillStyle = "#fff6b2";
  c.beginPath();
  c.arc(128, 128, 117, 0, tau);
  c.fill();
  for (let i = 0; i < 9; i++) {
    let a = (i * tau) / 9;
    c.fillStyle = i % 2 ? "#c7df47" : "#dfe966";
    c.beginPath();
    c.moveTo(128, 128);
    c.arc(128, 128, 106, a + 0.018, a + tau / 9 - 0.018);
    c.fill();
    for (let j = 0; j < 78; j++) {
      let b = rand(a + 0.04, a + tau / 9 - 0.04),
        r = rand(16, 101);
      c.fillStyle = pick(["#ffffff69", "#94bf3c72"]);
      c.beginPath();
      c.ellipse(128 + r * cos(b), 128 + r * sin(b), rand(2, 7), 1.2, b, 0, tau);
      c.fill();
    }
  }
  c.fillStyle = "#fffcd7";
  c.beginPath();
  c.arc(128, 128, 9, 0, tau);
  c.fill();
});
function lime(p, x, y, z, r, tilt = 0) {
  let g = group(p, x, y, z);
  g.rotation.x = tilt;
  cyl(g, 0, 0, 0, r, 0.17 * r, 0x83b733, r, 40);
  for (let k of [-1, 1]) {
    let o = mesh(g, new T.CircleGeometry(r * 0.997, 40), limeFace, 0, k * 0.087 * r, 0);
    o.rotation.x = -pi / 2;
  }
  return g;
}
function starfruit(p, x, y, z, r, a = 0) {
  let g = group(p, x, y, z);
  g.rotation.x = a;
  let pts = Array.from({ length: 10 }, (_, i) => {
    let q = (i * pi) / 5,
      t = i % 2 ? 0.53 * r : r;
    return [t * cos(q), t * sin(q)];
  });
  slab(g, pts, -r * 0.078, 0.15 * r, 0xffc11b, [], r * 0.035);
  slab(
    g,
    pts.map((v) => v.map((x) => x * 0.84)),
    r * 0.111,
    0.006,
    0xffe666,
  );
  for (let i = 0; i < 5; i++)
    ell(
      g,
      0.22 * r * cos((i * tau) / 5),
      0.12 * r,
      0.22 * r * sin((i * tau) / 5),
      0.052 * r,
      0.013 * r,
      0.091 * r,
      bronze,
      0,
    ).rotation.y = (-i * tau) / 5;
  return g;
}
function berry(p, x, y, z, r) {
  ell(p, x, y, z, r, r * 0.94, r, 0x474b99, 2);
  ring(p, x, y + r * 0.86, z, r * 0.26, r * 0.075, 0x222451, "y", 5);
  ell(p, x + r * 0.34, y + r * 0.67, z + r * 0.48, r * 0.13, r * 0.073, r * 0.09, 0x99bfea, 0);
}
function mint(p, x, y, z, s) {
  for (let i = 0; i < 3; i++) {
    let q = group(p, x, y, z);
    q.rotation.y = i * 2.1;
    q.rotation.z = 0.22;
    ell(q, 0.17 * s, 0, 0, 0.2 * s, 0.034 * s, 0.11 * s, 0x48b75e, 2);
    rod(q, [0, 0.03 * s, 0], [0.34 * s, 0.03 * s, 0], 0.008 * s, 0xb7de5e);
  }
}
const pads = [
  [-1.42, 5.94, 0.46],
  [-1.1, 6.88, 0.49],
  [-0.76, 7.94, 0.53],
  [-0.52, 9.11, 0.54],
  [-0.29, 10.34, 0.51],
  [-0.02, 11.52, 0.52],
  [1.41, 10.71, 0.68],
  [-2.32, 9.41, 0.69],
  [1.36, 7.26, 0.45],
  [2.94, 10.09, 0.34],
];
function floatAt(x, z, y = waterY) {
  let g = mobile(world, x, y, z);
  motions.push((t) => {
    g.position.set(
      x + 0.027 * sin(t * 0.75 + z),
      y + 0.017 * sin(t * 1.4 + x + z),
      z + 0.026 * cos(t * 0.81 + x),
    );
    g.rotation.x = 0.027 * sin(t + x);
    g.rotation.z = 0.032 * cos(t * 0.8 + z);
    g.rotation.y = 0.034 * sin(t * 0.64 + x);
  });
  return g;
}
for (let [x, z, r] of pads) lime(floatAt(x, z), 0, 0.018, 0, r);
for (let [x, z, r] of [
  [-2.57, 10.96, 0.43],
  [0.59, 8.58, 0.52],
  [2.12, 11.44, 0.33],
  [-1.78, 8.42, 0.28],
  [2.12, 7.54, 0.25],
  [3.37, 8.31, 0.39],
])
  starfruit(floatAt(x, z, x === 3.37 ? 0.29 : waterY), 0, 0.021, 0, r);
for (let [x, z] of [
  [-2.86, 9.71],
  [0.31, 7.28],
  [0.91, 11.43],
  [2.8, 10.71],
  [-1.59, 10.19],
  [3.94, 8.2],
]) {
  let g = floatAt(x, z, x > 3 ? 0.29 : waterY);
  mint(g, 0, 0.051, 0, 1.19);
  for (let i = 0; i < 3; i++) berry(g, 0.23 * cos(i * 2.1), 0.04, 0.23 * sin(i * 2.1), rand(0.11, 0.17));
}
for (let [x, y, z, r] of [
  [-2.2, -1, 10.9, 0.51],
  [1.6, -0.69, 11.21, 0.39],
  [-0.48, -1.46, 10.83, 0.47],
  [3.28, -0.89, 8.36, 0.31],
  [0.93, -1.17, 7.52, 0.4],
])
  lime(world, x, y, z, r, 1.04);
for (let [x, y, z] of [
  [-1.5, -0.44, 11.6],
  [0.69, -1.38, 11.52],
  [2.38, -1.27, 10.8],
  [2.36, -0.38, 8.71],
])
  starfruit(world, x, y, z, 0.28, 1.25);
for (let i = 0; i < 65; i++) {
  let x = rand(-2.75, 2.87),
    z = rand(7.2, 11.79);
  if (hypot(x - pondX, z - pondZ) > 3.7 || (z < 9.4 && x > 0.12)) continue;
  ell(world, x, rand(-1.76, -0.11), z, 0.019, 0.022, 0.019, foam, 0);
  if (i % 4 === 0) berry(world, x, rand(-1.71, -0.28), z, 0.094);
}
function ripple(x, y, z, start, period, r) {
  let g = group(water, x, y, z),
    m = flat(0xe5ffff, 0.72);
  for (let k of [1, 0.73]) {
    let o = mesh(g, new T.RingGeometry(k - 0.019, k, 36), m);
    o.rotation.x = -pi / 2;
    o.renderOrder = 9;
  }
  motions.push((t) => {
    let u = mod(t - start, period) / 1.63;
    g.visible = u < 1;
    g.scale.setScalar(0.02 + r * clamp(u));
    m.opacity = 0.76 * (1 - clamp(u));
  });
}
ripple(-1.65, 0.114, 10.7, 6, 11, 0.56);
ripple(1.41, 0.114, 9.86, 4, 9, 0.48);
ripple(2.96, 0.119, -3.99, 0, 1.1, 0.59);
const streamMat = new T.MeshPhongMaterial({
  color: 0x48bec1,
  transparent: true,
  opacity: 0.61,
  depthWrite: false,
  side: T.DoubleSide,
  shininess: 75,
});
for (let i = 1; i < edgeR.length; i++) {
  let [l, z] = edgeL[i - 1],
    [L, Z] = edgeL[i],
    r = edgeR[i - 1][0],
    R = edgeR[i][0];
  quad(world, [l, -0.23, z], [r, -0.23, z], [R, -0.23, Z], [L, -0.23, Z], 0x407d77);
  quad(water, [l, 0.09, z], [r, 0.09, z], [R, 0.09, Z], [L, 0.09, Z], streamMat).renderOrder = 3;
  for (let x of [l, r]) {
    rock(world, x, -0.018, z, rand(0.11, 0.27), rand(0.13, 0.24), 0.18, i % 3 !== 0);
    if (i % 8 === 0) fern(world, x, 0.12, z, 0.43);
  }
  for (let j = 0; j < 5; j++)
    ell(
      world,
      rand(l, r),
      -0.17,
      z,
      rand(0.044, 0.15),
      0.08,
      rand(0.052, 0.16),
      pick([grey, stone, 0x528f87, 0xb4ae82]),
      0,
    );
}
for (let i = 0; i < 59; i++) {
  let u = rand(-0.76, 0.76),
    phase = rand(0, 9.6),
    o = ell(water, 0, 0.101, 0, 0.014, 0.005, rand(0.038, 0.16), foam, 0);
  o.renderOrder = 7;
  motions.push((t) => {
    let z = mod(0.67 * t + phase, 9.6) - 4.27;
    o.position.set(streamX(z) + streamWidth(z) * u, 0.102, z);
    o.rotation.y = atan2(-0.29 + 0.413 * cos(z * 1.29), 1);
  });
}
for (let i = 0; i < 7; i++) {
  let x = 2.89 + (i - 3) * 0.025;
  tube(
    world,
    [
      [x, 3.87, -4.34],
      [x, 3.83, -4.17],
      [x, 3.36, -4.01],
      [x - 0.03, 0.09, -3.84],
    ],
    0.023,
    i % 3 ? streamMat : foam,
    21,
  );
  let o = ell(water, x, 0.13, -3.8, 0.097, 0.038, 0.09, foam, 0);
  o.renderOrder = 7;
  motions.push((t) => (o.position.y = 0.133 + 0.037 * sin(6 * t + i)));
}
for (let i = 0; i < 22; i++) {
  let o = ell(effects, 0, 0, 0, 0.013, 0.047, 0.012, foam, 0);
  motions.push((t) => {
    let u = mod(t * 1.12 + i / 22, 1);
    o.position.set(2.9 + 0.074 * sin(i), 3.86 - 3.74 * u * u, -4.23 + 0.46 * u);
  });
}
