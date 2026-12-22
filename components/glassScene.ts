import * as T from 'three';

// Face-local highlights and edge caustics keep the glass legible without an HDR environment.
const vs = `
    varying vec3 nn; varying vec3 pt; varying vec3 viewPos;
    void main(){
      pt=position;
      nn=normalize(normalMatrix*normal);
      vec4 v=modelViewMatrix*vec4(position,1.0);
      viewPos=v.xyz;
      gl_Position=projectionMatrix*v;
    }`;
const fs = `
    varying vec3 pt; varying vec3 nn; varying vec3 viewPos;
    uniform float tm; uniform float night; uniform float cyan; uniform float tail;
    float g(float v,float k){return exp(-v*v*k);}
    float ramp(float x,float a,float b){return smoothstep(a-.025,a,x)*(1.-smoothstep(b,b+.035,x));}
    void main(){
      vec3 n=normalize(nn);
      vec3 eye=normalize(-viewPos);
      vec3 refl=reflect(-eye,n);
      float u=pt.x/2.7+.5,v=pt.y/1.35+.5;
      float dx=min(1.35+pt.x,1.35-pt.x+tail*(pt.y+.675)*.95);
      float dy=.675-abs(pt.y);
      float dist=max(0.,min(dx,dy));
      float edge=clamp(1.-dist/.113,0.,1.);
      float inner=clamp(n.z,0.,1.);

      float slide=.102*sin(.76*tm)+refl.x*.3+refl.y*.31;
      float band=.35*u+.82*v+.45*slide;
      float s=u-.36*v+slide;
      float glint=g(dx-.043,16500.)+g(dy-.038,19222.);
      float deep=g(dy-.135,190.)+g(dx-.085,550.);
      float chroma=clamp(cyan+.18*(1.-inner),0.,1.);
      vec3 base=mix(vec3(.008,.115,.629),vec3(.006,.62,.846),chroma);
      vec3 tint=mix(vec3(.018,.427,1.),vec3(.29,1.,1.),chroma);
      vec3 light=vec3(.81,.98,1.);
      vec3 c=mix(base,tint,.08+.66*g(band-.68,10.)+.12*sin(u*3.+tm*.48));
      c+=vec3(.08,.16,.19)*g(s-.64,28.);
      c*=.91+.08*inner-.25*deep-.23*g(u-.98,52.)-.17*g(1.-v,26.);
      c+=tint*.47*g(v-.14,210.)*(.42+.58*cos(u*6.+tm*.53));
      c=mix(c,light,.59*g(s-.32,91.)*smoothstep(.31,.89,v));
      c=mix(c,light,.36*ramp(s,.06,.39)*ramp(v,.57,1.25));
      c+=vec3(.16,.25,.32)*g(u+v*.31-.955-.13*slide,80.);
      c+=light*.51*g(v-(.09+.10*pow(abs(2.*u-1.),2.)),1150.)*g(u-.40-slide,19.);
      c+=vec3(.15,.40,.50)*g(v-.102,880.)*g(u-.64+slide,33.);
      c=mix(c,c*.43+vec3(.02,.12,.32),edge*.74);
      c+=vec3(.38,.65,.7)*glint*(.76+.24*sin(s*10.+tm));
      c+=light*(.19+.72*g(refl.x+.28,11.))*pow(1.-abs(dot(n,eye)),3.)*.8;
      c+=light*.34*edge*g(refl.y-.82,12.);
      c+=light*.8*edge*g(.84-refl.z,220.);
      c+=light*.66*edge*g(s-.4-.19*sin(tm*.48),270.);
      c+=vec3(.26,.46,.36)*edge*g(v-.02,45.);
      c *= mix(1.,.84+.25*edge,night);
      gl_FragColor=vec4(clamp(c,0.,1.),1.);
    }`;

export function glassScene(canvas: HTMLCanvasElement, onFailure: () => void) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.debug.onShaderError = onFailure;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-2.84, 2.84, 2.84, -2.84, 0.1, 50);
  const root = new T.Group(),
    pivot = new T.Group();
  scene.add(root);
  root.add(pivot);
  camera.position.z = 12;
  const tick = { value: 0 },
    night = { value: 0 };
  const facets: { mesh: T.Mesh; x: number; y: number; z: number; yaw: number; tail: boolean }[] = [];
  function pane(x: number, z: number, yaw: number, blue: number, tail = false) {
    const shape = new T.Shape();
    const points = [
      [-1.33, -0.655],
      [1.33, -0.655],
      [tail ? 2.574 : 1.33, 0.655],
      [-1.33, 0.655],
    ];
    const radius = 0.039;
    const rnd = (a: number[], b: number[]): [number, number] => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return [a[0] + ((b[0] - a[0]) * radius) / l, a[1] + ((b[1] - a[1]) * radius) / l];
    };
    for (let i = 0; i < 4; i++) {
      const a = points[i],
        b = points[(i + 1) % 4],
        c = points[(i + 3) % 4];
      if (!i) shape.moveTo(...rnd(a, c));
      else shape.lineTo(...rnd(a, c));
      shape.quadraticCurveTo(a[0], a[1], ...rnd(a, b));
    }
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, {
      depth: 0.083,
      bevelEnabled: true,
      curveSegments: 5,
      bevelSegments: 6,
      bevelThickness: 0.034,
      bevelSize: 0.024,
      steps: 1,
    });
    geo.translate(0, 0, -0.0415);
    const mesh = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        uniforms: { tm: tick, night, cyan: { value: blue }, tail: { value: tail ? 1 : 0 } },
        vertexShader: vs,
        fragmentShader: fs,
      }),
    );
    mesh.position.set(x, tail ? -1.59 : 0, z);
    mesh.rotation.y = yaw;
    pivot.add(mesh);
    facets.push({ mesh, x, z, yaw, y: mesh.position.y, tail });
  }
  pane(0, 1.297, 0, 1);
  pane(0, -1.297, Math.PI, 1);
  pane(1.297, 0, Math.PI / 2, 0);
  pane(-1.297, 0, -Math.PI / 2, 0);
  pane(0, 1.297, 0, 0, true);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(5.15, 0.84),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { tm: tick },
      vertexShader:
        'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;uniform float tm;
    void main(){vec2 q=(v-.5)*2.;float l=exp(-4.4*q.x*q.x-5.2*q.y*q.y);
    float a=exp(-15.*q.x*q.x-17.*q.y*q.y);
    float y=q.y+.18*cos(q.x*6.+tm*.44);
    float rim=exp(-38.*y*y-9.*abs(q.x*q.x-.18));
    gl_FragColor=vec4(mix(vec3(.0,.29,.92),vec3(.04,.91,.975),rim),l*.29+a*.18+rim*.09);}`,
    }),
  );
  shadow.position.set(0.04, -2.396, -5);
  scene.add(shadow);
  pivot.position.y = 0.77;

  const dustGeometry = new T.BufferGeometry();
  const positions = new Float32Array(78 * 3);
  for (let i = 0; i < 78; i++) {
    const angle = i * 2.39996;
    const distance = 1.2 + (1.46 * ((i * 23) % 79)) / 79;
    positions[3 * i] = distance * Math.cos(angle);
    positions[3 * i + 1] = distance * Math.sin(angle);
    positions[3 * i + 2] = -2.8 + Math.sin(angle * 2);
  }
  dustGeometry.setAttribute('position', new T.BufferAttribute(positions, 3));
  const dustMaterial = new T.PointsMaterial({
    color: 0x438cff,
    size: 2.6,
    transparent: true,
    depthWrite: false,
  });
  const dust = new T.Points(dustGeometry, dustMaterial);
  scene.add(dust);

  function frame(t: number, x: number, y: number, progress: number, dark: boolean) {
    tick.value = t;
    night.value = Number(dark);
    // Scroll opens the four faces around the cut ribbon and folds them back together.
    const split = Math.sin(progress * Math.PI) ** 2;
    for (const pane of facets) {
      const { mesh, x: ox, y: oy, z: oz, yaw, tail } = pane;
      mesh.position.set(
        ox * (1 + 0.42 * split),
        oy + (tail ? -0.48 * split - 0.03 * Math.sin(t - 0.8) : 0.38 * split * Math.cos(yaw)),
        oz * (1 + 0.42 * split),
      );
      mesh.rotation.set(0.29 * split * Math.cos(yaw), yaw + split * 0.32, (tail ? -0.27 : 0.22) * split);
    }
    root.rotation.set(
      0.607 + 0.042 * Math.sin(0.78 * t) + 0.191 * y + 0.22 * split,
      -Math.PI * 0.25 + 0.092 * Math.sin(0.5 * t) + 0.54 * x + split * 0.87,
      0.012 * Math.cos(0.51 * t) + 0.018 * x,
      'XYZ',
    );
    root.position.y = 0.04 + 0.052 * Math.sin(t * 1.03);
    root.scale.setScalar(1 - 0.047 * Math.abs(x) - 0.045 * Math.abs(y) - 0.275 * split);
    shadow.scale.x = 1 + 0.041 * Math.sin(0.98 * t);
    dust.rotation.z = t * 0.026 + x * 0.19;
    dust.position.y = 0.075 * Math.sin(t * 0.85) + y * 0.055;
    dustMaterial.opacity = dark ? 0.62 : 0.32;
    renderer.render(scene, camera);
  }
  return {
    frame,
    resize(cssSize: number) {
      const pixels = Math.min(1240, Math.round(cssSize * Math.min(devicePixelRatio, 2)));
      renderer.setSize(pixels, pixels, false);
      dustMaterial.size = Math.max(1.5, pixels * 0.0034);
    },
    dispose() {
      for (const object of [...facets.map((f) => f.mesh), dust, shadow]) {
        object.geometry.dispose();
        for (const material of [object.material].flat()) material.dispose();
      }
      renderer.dispose();
    },
  };
}
