/**
 * The projects stage: one WebGL canvas that shows each client's real website on
 * a curved screen and a phone, scrolling as the page scrolls. Between projects
 * the whole scene, colour included, is blown away as grains.
 */

const MASK = `
uniform vec2 uRes;
uniform float uReveal, uHide, uCell;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
const float BAND=.34;
// x: 1 when this grain belongs to the scene. y: how close it is to the moving front.
vec2 grain(){
  if(uReveal>=1. && uHide<=0.) return vec2(1.,0.);
  vec2 uv=gl_FragCoord.xy/uRes;
  vec2 cell=floor(gl_FragCoord.xy/uCell);
  float h=hash(cell);
  float front=.62*uv.x+.12*uv.y+.26*noise(uv*vec2(5.,3.)+2.);
  float on=(uReveal*(1.+2.2*BAND)-front)/BAND;
  float off=(uHide*(1.+2.2*BAND)-front)/BAND;
  float keep=step(h,on)*(1.-step(h,off));
  float near=max(1.-smoothstep(0.,1.1,abs(on-.35)), (1.-smoothstep(0.,1.1,abs(off-.35)))*min(1.,uHide*12.));
  return vec2(keep, near*step(.45,hash(cell+7.)));
}
`;

const GROUND_VS = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0.,1.); }`;

const GROUND_FS = `#version 300 es
precision highp float;
uniform vec3 uColor;
uniform vec3 uGold;
${MASK}
out vec4 o;
void main(){
  vec2 g=grain(); if(g.x<.5) discard;
  o=vec4(mix(uColor,uGold,g.y*.85),1.);
}`;

const PANEL_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 aUv;
uniform vec2 uSize;
uniform vec3 uPos, uRot;
uniform float uAspect, uCurve, uBend, uGrow;
out vec2 vUv;
out float vFace;
const float D=2.6;
void main(){
  vUv=aUv;
  vec2 q=aUv-.5;
  vec3 p=vec3(q*uSize*uGrow,0.);
  p.z+=uCurve*q.x*q.x*4.;
  p.z-=uBend*(q.y*q.y*4.-.3);
  float cx=cos(uRot.x),sx=sin(uRot.x),cy=cos(uRot.y),sy=sin(uRot.y),cz=cos(uRot.z),sz=sin(uRot.z);
  p.xy=mat2(cz,sz,-sz,cz)*p.xy;
  p.yz=mat2(cx,sx,-sx,cx)*p.yz;
  p.xz=mat2(cy,-sy,sy,cy)*p.xz;
  p+=uPos;
  vFace=sy*.5+q.x*uCurve*2.;
  float w=D-p.z;
  gl_Position=vec4(p.x*2.*D/uAspect,p.y*2.*D,0.,w);
}`;

const PANEL_FS = `#version 300 es
precision highp float;
in vec2 vUv;
in float vFace;
uniform sampler2D uTex;
uniform vec2 uSize;
uniform float uGrow, uRadius, uBezel, uTop, uWindow, uReady, uShadow;
uniform vec3 uGold;
${MASK}
out vec4 o;
float box(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){
  vec2 g=grain(); if(g.x<.5) discard;
  vec2 p=(vUv-.5)*uSize*uGrow;
  float d=box(p,uSize*.5,uRadius);
  if(uShadow>0.){
    float s=1.-smoothstep(-uShadow,uShadow,d);
    o=vec4(0.,0.,0.,s*s*.34); return;
  }
  float aa=fwidth(d);
  float a=1.-smoothstep(-aa,aa,d);
  if(a<.01) discard;
  vec2 inner=uSize-2.*uBezel;
  vec2 uv=p/inner+.5;
  float di=box(p,inner*.5,max(uRadius-uBezel,.001));
  vec3 page=mix(vec3(.13),texture(uTex,vec2(uv.x,uTop+(1.-uv.y)*uWindow)).rgb,uReady);
  page*=1.-clamp(abs(vFace)*.12,0.,.08);
  vec3 col=mix(page,vec3(.045,.05,.055),smoothstep(-aa,aa,di));
  col=mix(col,uGold,g.y*.7);
  o=vec4(col*a,a);
}`;

const GRID_X = 36;
const GRID_Y = 24;
const GOLD: RGB = [0.965, 0.78, 0.267];

type RGB = [number, number, number];
type Vec3 = [number, number, number];

export interface Scene {
  shots: string;
  ground: RGB;
}

interface Shot {
  tex: WebGLTexture;
  /** Height over width of the capture. */
  tall: number;
  ready: number;
  loaded: boolean;
}

/** How far into the stage the page has scrolled. */
export interface Position {
  /** 0 before the stage arrives, 1 once the first scene fills it. */
  enter: number;
  /** Scenes scrolled, from 0; each whole number is one scene. */
  at: number;
  /** 0 while the last scene holds, 1 once it has blown away. */
  leave: number;
}

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

export class WorkStage {
  private gl: WebGL2RenderingContext;
  private ground: WebGLProgram;
  private panel: WebGLProgram;
  private vao: WebGLVertexArrayObject;
  private empty: WebGLVertexArrayObject;
  private buffer: WebGLBuffer;
  private at = new Map<WebGLProgram, Record<string, WebGLUniformLocation>>();
  private shots: { desk: Shot; phone: Shot }[];
  private raf = 0;
  private last = 0;
  private prev = 0;
  private speed = 0;
  private tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  private dead = false;
  private asked = false;
  private seen = "";
  private slow = 0;
  private scale = 1;

  constructor(
    private canvas: HTMLCanvasElement,
    private scenes: Scene[],
    private where: () => Position,
  ) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "high-performance" });
    if (!gl) throw new Error("WebGL2 is not available");
    this.gl = gl;
    this.ground = this.program(GROUND_VS, GROUND_FS);
    this.panel = this.program(PANEL_VS, PANEL_FS);

    const verts: number[] = [];
    for (let y = 0; y < GRID_Y; y++) {
      for (let x = 0; x < GRID_X; x++) {
        const [a, b, c, d] = [x / GRID_X, (x + 1) / GRID_X, y / GRID_Y, (y + 1) / GRID_Y];
        verts.push(a, c, b, c, b, d, a, c, b, d, a, d);
      }
    }
    this.empty = gl.createVertexArray()!;
    this.vao = gl.createVertexArray()!;
    this.buffer = gl.createBuffer()!;
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    this.shots = scenes.map(() => ({ desk: this.blank(), phone: this.blank() }));
    this.resize();
  }

  /** Fetch the captures, first scene first. */
  load() {
    if (this.asked) return;
    this.asked = true;
    this.scenes
      .reduce(
        (chain, s, i) =>
          chain.then(() =>
            Promise.all([
              this.fetch(`${s.shots}-desk.webp`, this.shots[i].desk),
              this.fetch(`${s.shots}-phone.webp`, this.shots[i].phone),
            ]).then(() => undefined),
          ),
        Promise.resolve() as Promise<void>,
      )
      .catch(() => undefined);
  }

  pointer(x: number, y: number) {
    this.tilt.tx = x / window.innerWidth - 0.5;
    this.tilt.ty = y / window.innerHeight - 0.5;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75) * this.scale;
    const w = Math.round(this.canvas.clientWidth * dpr);
    const h = Math.round(this.canvas.clientHeight * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.seen = "";
    }
  }

  start() {
    if (this.raf || this.dead) return;
    this.last = performance.now();
    const loop = (now: number) => {
      this.raf = requestAnimationFrame(loop);
      this.frame(now);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  destroy() {
    this.stop();
    this.dead = true;
    const gl = this.gl;
    this.shots.forEach((s) => {
      gl.deleteTexture(s.desk.tex);
      gl.deleteTexture(s.phone.tex);
    });
    gl.deleteBuffer(this.buffer);
    gl.deleteVertexArray(this.vao);
    gl.deleteVertexArray(this.empty);
    gl.deleteProgram(this.ground);
    gl.deleteProgram(this.panel);
  }

  private frame(now: number) {
    const dt = clamp((now - this.last) / 1000, 0.001, 0.05);
    this.last = now;
    const { enter, at, leave } = this.where();
    this.speed = lerp(this.speed, clamp((at - this.prev) / dt, -2.5, 2.5), 1 - Math.exp(-dt * 9));
    this.prev = at;
    const k = 1 - Math.exp(-dt * 5);
    this.tilt.x += (this.tilt.tx - this.tilt.x) * k;
    this.tilt.y += (this.tilt.ty - this.tilt.y) * k;
    this.shots.forEach((s) =>
      [s.desk, s.phone].forEach((t) => (t.ready = clamp(t.ready + (t.loaded ? dt * 3 : 0)))),
    );

    // Nothing moved since the last frame: what is on the canvas still stands.
    const moved = [enter, at, leave, this.speed, this.tilt.x, this.tilt.y].map((v) => v.toFixed(4)).join();
    const state = moved + this.shots.map((s) => s.desk.ready + s.phone.ready).join();
    if (state === this.seen) return;
    this.seen = state;

    // Weak graphics cards get fewer pixels rather than fewer frames.
    this.slow = lerp(this.slow, dt > 0.022 ? 1 : 0, 0.05);
    if (this.slow > 0.75 && this.scale > 0.6) {
      this.scale *= 0.82;
      this.slow = 0;
      this.resize();
    }

    const gl = this.gl;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (enter <= 0 || leave >= 1) return;

    const last = this.scenes.length - 1;
    this.scenes.forEach((_, i) => {
      const shown = i === 0 ? enter : ease(clamp((at - i + 0.36) / 0.46));
      const covered = i < last && at - (i + 1) + 0.36 >= 0.46;
      if (shown > 0 && !covered) this.scene(i, shown, at - i, i === last ? leave : 0);
    });
  }

  private scene(i: number, reveal: number, t: number, hide: number) {
    const gl = this.gl;
    const { width: W, height: H } = this.canvas;
    const mask = (u: Record<string, WebGLUniformLocation>) => {
      gl.uniform2f(u.uRes, W, H);
      gl.uniform1f(u.uReveal, reveal);
      gl.uniform1f(u.uHide, hide);
      gl.uniform1f(u.uCell, Math.max(2, Math.round((W / this.canvas.clientWidth) * 2)));
      gl.uniform3f(u.uGold, ...GOLD);
    };

    if (reveal >= 1 && hide <= 0) {
      gl.clearColor(...this.scenes[i].ground, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    } else {
      const g = this.at.get(this.ground)!;
      gl.useProgram(this.ground);
      gl.bindVertexArray(this.empty);
      mask(g);
      gl.uniform3f(g.uColor, ...this.scenes[i].ground);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    const aspect = W / H;
    const narrow = aspect < 0.85;
    const p = this.at.get(this.panel)!;
    gl.useProgram(this.panel);
    gl.bindVertexArray(this.vao);
    mask(p);
    gl.uniform1f(p.uAspect, aspect);
    gl.uniform1i(p.uTex, 0);

    const drift = 0.35 - t;
    const read = ease(clamp((t + 0.12) / 0.86));
    const { x: mx, y: my } = this.tilt;
    // Alternate which way the screen faces, so no two scenes in a row match.
    const flip = i % 2 ? -1 : 1;

    const dw = narrow ? aspect * 1.28 : Math.min(aspect * 0.6, 1.12);
    const desk = {
      size: [dw, dw / 1.6] as [number, number],
      pos: (narrow
        ? [aspect * 0.16 * flip, 0.24 + drift * 0.05, -0.35]
        : [aspect * 0.5 - dw * (flip > 0 ? 0.5 : 0.53), 0.03 + drift * 0.1, 0]) as Vec3,
      rot: [
        lerp(0.1, -0.06, clamp(t)) + my * 0.12,
        flip * lerp(-0.5, -0.2, clamp(t + 0.2)) + mx * 0.22,
        flip * lerp(0.035, 0, clamp(t + 0.2)),
      ] as Vec3,
      curve: 0.09,
      radius: 0.016,
      bezel: 0.006,
    };
    const ph = narrow ? 0.42 : 0.57;
    const phone = {
      size: [ph / 2.05, ph] as [number, number],
      pos: (narrow
        ? [-aspect * 0.17 * flip, 0.18 + drift * 0.06, 0.2]
        : [desk.pos[0] - flip * dw * (flip > 0 ? 0.38 : 0.255), -0.06 + drift * 0.16, 0.3]) as Vec3,
      rot: [my * 0.18, flip * lerp(0.42, 0.14, clamp(t + 0.2)) + mx * 0.34, flip * -0.03] as Vec3,
      curve: 0,
      radius: 0.036,
      bezel: 0.0085,
    };
    this.device(p, desk, this.shots[i].desk, read);
    this.device(p, phone, this.shots[i].phone, read);
  }

  private device(
    u: Record<string, WebGLUniformLocation>,
    d: { size: [number, number]; pos: Vec3; rot: Vec3; curve: number; radius: number; bezel: number },
    shot: Shot,
    read: number,
  ) {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, shot.tex);
    gl.uniform2f(u.uSize, ...d.size);
    gl.uniform3f(u.uRot, ...d.rot);
    gl.uniform1f(u.uCurve, d.curve);
    gl.uniform1f(u.uBend, this.speed * 0.055);
    gl.uniform1f(u.uRadius, d.radius);
    gl.uniform1f(u.uBezel, d.bezel);
    const window = (d.size[1] - 2 * d.bezel) / (d.size[0] - 2 * d.bezel) / shot.tall;
    gl.uniform1f(u.uWindow, Math.min(window, 1));
    gl.uniform1f(u.uTop, read * Math.max(0, 1 - window));
    gl.uniform1f(u.uReady, shot.ready);
    const count = GRID_X * GRID_Y * 6;

    gl.uniform1f(u.uGrow, 1.5);
    gl.uniform1f(u.uShadow, 0.09);
    gl.uniform3f(u.uPos, d.pos[0] + 0.012, d.pos[1] - 0.05, d.pos[2] - 0.05);
    gl.drawArrays(gl.TRIANGLES, 0, count);
    gl.uniform1f(u.uGrow, 1.01);
    gl.uniform1f(u.uShadow, 0);
    gl.uniform3f(u.uPos, ...d.pos);
    gl.drawArrays(gl.TRIANGLES, 0, count);
  }

  private blank(): Shot {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([34, 34, 34, 255]));
    return { tex, tall: 2.5, ready: 0, loaded: false };
  }

  private async fetch(url: string, shot: Shot) {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (this.dead) return;
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, shot.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
    if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    shot.tall = img.naturalHeight / img.naturalWidth;
    shot.loaded = true;
  }

  private program(vs: string, fs: string) {
    const gl = this.gl;
    const prog = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
      gl.attachShader(prog, sh);
      gl.deleteShader(sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "program");
    const map: Record<string, WebGLUniformLocation> = {};
    for (let i = 0; i < gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS); i++) {
      const name = gl.getActiveUniform(prog, i)!.name;
      map[name] = gl.getUniformLocation(prog, name)!;
    }
    this.at.set(prog, map);
    return prog;
  }
}
