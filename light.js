// Warm light and graphic shadow bands are evaluated in world space.
const skyMat = new T.ShaderMaterial({
  side: T.BackSide,
  depthWrite: false,
  vertexShader: `varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `varying vec3 D;${noiseShader}
void main(){vec3 d=normalize(D);float h=smoothstep(-.86,.45,d.y);vec3 c=mix(vec3(1.,.82,.55),vec3(.22,.59,.91),h);float n=noise(d.xz*vec2(4.,23.)+d.y*vec2(1.,27.))+.28*noise(d.xz*43.);c=mix(c,vec3(1.,.95,.83),.6*smoothstep(.68,.98,n)*h);c+=.4*pow(max(0.,dot(d,normalize(vec3(.8,.46,-.75)))),8.);gl_FragColor=vec4(c,1.);}`,
});
let sky = mesh(scene, new T.SphereGeometry(100, 40, 24), skyMat);
sky.castShadow = false;
sky.renderOrder = -100;
shadow(scene, -0.4, -3.19, 0.37, 46, 45);
shadow(scene, -0.58, -3.18, 0.48, 35, 35);
for (let i = 0; i < 20; i++) {
  let o = halo(effects, rand(-11, 11), rand(2.4, 7), rand(-11.84, -9.4), 4, 0xcde1e7, 0.105);
  o.scale.x = 7;
}
function shaft(x, y, z, h, w, dx, dz, strength) {
  let m = new T.ShaderMaterial({
    uniforms: { amp: { value: strength } },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;uniform float amp;void main(){float f=pow(max(0.,sin(3.14159*v.x)),2.)*smoothstep(0.,.24,v.y)*(1.-smoothstep(.59,1.,v.y));gl_FragColor=vec4(1.,.74,.28,amp*f);}`,
  });
  let o = quad(
    effects,
    [x - w, y, z],
    [x + w, y, z],
    [x + dx + w * 0.39, y + h, z + dz],
    [x + dx - w * 0.39, y + h, z + dz],
    m,
  );
  motions.push((t) => {
    m.uniforms.amp.value = strength * (1 - 0.91 * cloud(t, x, z)) * (0.91 + 0.09 * sin(t * 0.73 + x));
    o.position.x = 0.05 * sin(t * 0.39 + z);
  });
}
for (let [x, z] of [
  [-3, -1],
  [0.4, 2],
  [4, 6],
  [8.8, 2],
  [-8, 4],
  [-1, 8],
])
  for (let i = 0; i < 3; i++)
    shaft(x + i * 0.66, 0.03, z, 10, i ? rand(0.18, 0.45) : 1.02, 6.5, -5.65, i ? 0.066 : 0.104);
shaft(-7.95, 1.33, -4.41, 4.62, 1.26, 0.59, -0.67, 0.17);
sparkField(effects, 780, 0xffe7a0, 0.069, (t, a, b, c, d) => [
  a * 22 - 11 + 0.34 * sin(t * 0.41 + 23 * d),
  0.21 + mod(b * 7 + 0.064 * t, 7),
  c * 20 - 10 + 0.29 * cos(t * 0.36 + a * 22),
]);
sparkField(effects, 100, 0xffde87, 0.023, (t, a, b, c) => [
  -8.36 + a * 1.9 + 0.15 * sin(t * 0.63 + c * 37),
  1.49 + mod(b * 4 + 0.053 * t, 4),
  -5.77 + c * 1.68,
]);
bake(world);
const styled = new Set();
world.traverse((o) => {
  let m = o.material;
  if (!m) return;
  if (m.userData.foliage) o.castShadow = true;
  if (styled.has(m) || (!m.isMeshStandardMaterial && !m.userData.foliage)) return;
  styled.add(m);
  let leaves = !!m.userData.foliage,
    ground = !!m.userData.moss;
  m.customProgramCacheKey = () => (leaves ? "leaves" : ground ? "moss" : "inked");
  m.onBeforeCompile = (s) => {
    s.uniforms.gTime = clockU;
    s.vertexShader =
      "varying vec3 gardenP;\n" +
      s.vertexShader.replace(
        "#include <project_vertex>",
        "#include <project_vertex>\ngardenP=(modelMatrix*vec4(transformed,1.)).xyz;",
      );
    s.fragmentShader =
      "varying vec3 gardenP;uniform float gTime;\n" +
      noiseShader +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
vec3 gp=gardenP;float gt=mod(gTime+.19*gp.x+.07*gp.z,90.);float dim=smoothstep(51.,57.,gt)*(1.-smoothstep(63.,71.,gt));
vec2 dp=gp.xz+gp.y*vec2(.65,-.565);float dn=noise(dp*1.35+.12*sin(gTime*.79+dp.yx))*.72+.28*noise(dp*4.7);
float patchLight=smoothstep(.40,.46,dn);
${
  leaves
    ? `outgoingLight*=mix(vec3(.79,.72,.86),vec3(1.32,1.15,.95),patchLight);outgoingLight+=vec3(.024,.009,.001)*patchLight;`
    : `
vec3 al=diffuseColor.rgb;vec3 direct=reflectedLight.directDiffuse;float level=dot(direct,vec3(.33))/max(.016,dot(al,vec3(.33)));float band=.46*smoothstep(.06,.091,level)+.36*smoothstep(.26,.29,level)+.18*smoothstep(.55,.59,level);
outgoingLight=reflectedLight.indirectDiffuse*vec3(.87,.88,1.1)+mix(direct,al*vec3(.84,.67,.42)*band,.46)*(.79+.21*patchLight)+reflectedLight.directSpecular;
vec3 wn=inverseTransformDirection(normal,viewMatrix);
float soft=dot(wn,normalize(vec3(-.49,.71,.52)));
float wash=.18+.44*smoothstep(.04,.12,soft)+.38*smoothstep(.63,.68,soft);
outgoingLight*=.73+.37*wash;
outgoingLight+=vec3(.011,.009,.022)*(1.-band);
float front=smoothstep(.12,.18,dot(wn,normalize(vec3(-.38,.67,.63))));
float dap=smoothstep(.36,.425,noise((gp.xz+gp.y*vec2(-.61,.88))*1.54+.05*sin(gTime*.91))+dn*.23);
float room=step(-11.6,gp.x)*step(gp.x,-4.25)*step(-8.3,gp.z)*step(gp.z,.24)*step(1.22,gp.y);
float stripe=mod(gp.x+.62*gp.y+.54*gp.z,2.48);
float beam=smoothstep(.44,.5,stripe)*(1.-smoothstep(1.91,1.99,stripe));
float spot=1.-smoothstep(.69,.84,length(gp.xz-vec2(-7.5,-4.95)+vec2(.19,-.21)*(gp.y-3.)));
float sunlit=mix(.31*dap, (.15+.9*beam*dap+.65*spot)*(.69+.31*smoothstep(-3.,-1.,gp.z)),room);
outgoingLight+=al*vec3(1.12,.76,.35)*front*sunlit*(1.-dim*.76);
outgoingLight+=vec3(.25,.12,.027)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*max(0.,soft)*(.27+sunlit);

float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.);outgoingLight+=vec3(.18,.094,.025)*rim*band*(1.-dim);
if((gp.z>5.&&gp.z<11.99&&length(gp.xz-vec2(.12,9.38))<4.17&&gp.y<.39)||(gp.x< -4.&&gp.z<0.&&gp.y>4.7)){float ca=noise(gp.xz*3.+gp.y+.24*gTime+dn);outgoingLight+=vec3(.055,.12,.11)*(1.-smoothstep(.01,.051,abs(ca-.57)))*(1.-dim);}
${ground ? `float l=noise(gp.xz*1.5)*.5+noise(gp.xz*7.)*.29+.21*noise(gp.xz*45.);outgoingLight*=l<.39?vec3(.42,.69,.8):l<.55?vec3(.73,.85,.73):vec3(1.13,1.06,.86);if(l>.71)outgoingLight+=vec3(.086,.06,.003);` : ""}`
}
outgoingLight*=mix(vec3(1.),vec3(.47,.57,.83),dim);
#include <opaque_fragment>`,
      );
  };
});
hemi.color.set(0xe2e1ff);
hemi.groundColor.set(0xe5b8af);
hemi.intensity = 1.53;
sun.intensity = 3.16;
const hdr = renderer.extensions.has("EXT_color_buffer_float") ? T.HalfFloatType : T.UnsignedByteType;
reflection.texture.type = hdr;
const canvasRT = new T.WebGLRenderTarget(8, 8, {
    type: hdr,
    samples: 4,
    depthTexture: new T.DepthTexture(8, 8, T.UnsignedIntType),
  }),
  postScene = new T.Scene(),
  postCam = new T.Camera();
const filmMat = new T.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: {
    src: { value: canvasRT.texture },
    depthMap: { value: canvasRT.depthTexture },
    pixel: { value: new T.Vector2() },
    widthPx: { value: 1 },
  },
  vertexShader: `varying vec2 U;void main(){U=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `varying vec2 U;uniform sampler2D src,depthMap;uniform vec2 pixel;uniform float widthPx;
float dep(vec2 p){return 1./max(.00001,1.000139-texture2D(depthMap,p).r);}
void main(){vec3 c=texture2D(src,U).rgb;float z=dep(U),edge=0.,ao=0.;vec3 bloom=vec3(0.);vec2 d=pixel*max(.73,widthPx/1650.);
for(int i=0;i<6;i++){float a=float(i)*1.0472;vec2 v=vec2(cos(a),sin(a))*d;float b=dep(U+v),f=dep(U-v);edge=max(edge,abs(b+f-2.*z)/max(z,1.));float r=(z-dep(U+v*5.))/z;ao+=smoothstep(.004,.03,r)*(1.-smoothstep(.11,.5,r));bloom+=max(vec3(0.),texture2D(src,U+v*4.).rgb-.88)+.48*max(vec3(0.),texture2D(src,U+v*11.).rgb-.99);}
c+=bloom*.031;c*=1.-.052*ao;float line=.32*smoothstep(.018,.085,edge);if(z<5300.)c=mix(c,c*vec3(.14,.08,.18)+vec3(.014,.004,.011),line);
c=mix(vec3(dot(c,vec3(.22,.69,.09))),c,1.085);c=max(c,vec3(0.));c=mix(c,vec3(.75)+.25*(1.-exp(-max(vec3(0.),c-.75)*3.8)),step(vec3(.75),c));c*=1.-.13*dot(U-.5,U-.5);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5)*.009;}`,
});
let screenQuad = mesh(postScene, new T.PlaneGeometry(2, 2), filmMat);
screenQuad.frustumCulled = false;
let forcedSize = null;
function sizeScene() {
  let [w, h] = forcedSize || [innerWidth, innerHeight],
    s = forcedSize ? 1 : min(exporting ? 1 : devicePixelRatio, 3840 / w, 2160 / h, exporting ? 4 : 2100 / w);
  w = Math.max(1, Math.round(w * s));
  h = Math.max(1, Math.round(h * s));
  if (renderer.domElement.width !== w || renderer.domElement.height !== h || canvasRT.width !== w) {
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100vw";
    renderer.domElement.style.height = "100vh";
    canvasRT.setSize(w, h);
    reflection.setSize(Math.min(1280, Math.ceil(w * 0.48)), Math.min(720, Math.ceil(h * 0.48)));
    filmMat.uniforms.pixel.value.set(1 / w, 1 / h);
    filmMat.uniforms.widthPx.value = w;
  }
  camera.aspect = w / h;
}
renderer.shadowMap.autoUpdate = false;
const pondBounds = new T.Sphere(V(0, 0, 9.24), 5),
  frustum = new T.Frustum();
function draw(t) {
  clockU.value = t;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  for (let f of motions) f(t);
  renderer.shadowMap.needsUpdate = true;
  frustum.setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
  );
  pane.visible = false;
  if (camera.position.y > waterY && frustum.intersectsSphere(pondBounds)) {
    mirrorCam.position.copy(camera.position);
    mirrorCam.position.y = 2 * waterY - camera.position.y;
    let d = camera.getWorldDirection(V());
    d.y *= -1;
    mirrorCam.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    mirrorCam.up.y *= -1;
    mirrorCam.lookAt(mirrorCam.position.clone().add(d));
    mirrorCam.projectionMatrix.copy(camera.projectionMatrix);
    mirrorCam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    mirrorCam.updateMatrixWorld();
    mirrorVP.multiplyMatrices(mirrorCam.projectionMatrix, mirrorCam.matrixWorldInverse);
    water.visible = false;
    renderer.clippingPlanes = [clipPlane];
    sky.position.copy(mirrorCam.position);
    renderer.setRenderTarget(reflection);
    renderer.render(scene, mirrorCam);
    renderer.clippingPlanes = [];
    water.visible = true;
  }
  paintPane();
  sky.position.copy(camera.position);
  renderer.setRenderTarget(canvasRT);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  renderer.render(postScene, postCam);
}
