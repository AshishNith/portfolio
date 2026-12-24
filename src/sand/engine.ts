import type { Shape } from "./shapes";

/**
 * Up to ~72k grains of sand, simulated on the GPU with transform feedback.
 *
 * Every grain has a home in the current shape. The pointer ploughs grains
 * aside and leaves them "hot": hot grains barely feel the pull home, so a
 * furrow stays open for a moment, then creeps shut as the grains cool.
 */

const UPDATE_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 aState; // xy position, zw velocity (css px)
layout(location=1) in float aHeat;
uniform highp sampler2D uFrom, uTo;
uniform vec3 uRectFrom, uRectTo;   // xy origin, z width (css px)
uniform vec2 uShiftFrom, uShiftTo; // how far each rect moved since last frame
uniform float uMix, uDt, uTime, uHeight, uCount, uKick, uCalm, uSnap, uReach;
uniform vec2 uPtr, uPtrV;
uniform vec3 uBurst;
uniform vec2 uPulse;               // strength, centre line (css px)
out vec4 vState;
out float vHeat;

float hash(float n){ return fract(sin(n*91.3458)*47453.5453); }

void main(){
  float id = float(gl_VertexID);
  int tw = textureSize(uFrom,0).x;
  ivec2 tc = ivec2(gl_VertexID%tw, gl_VertexID/tw);
  float r1 = hash(id), r2 = hash(id+7.31), r3 = hash(id+19.7);

  vec2 a = uRectFrom.xy + texelFetch(uFrom,tc,0).xy*uRectFrom.z;
  vec2 b = uRectTo.xy   + texelFetch(uTo,tc,0).xy*uRectTo.z;

  // Grains leave in a sweep from left to right, each with its own delay.
  float wait = mix(id/uCount, r1, .45)*.58;
  float t = clamp((uMix-wait)/.42, 0., 1.);
  float e = t*t*(3.-2.*t);
  float air = sin(3.14159*t);
  float swirl = b.x*.006 + a.y*.004 + r2*2.4;
  vec2 target = mix(a,b,e)
    + air*uCalm*uHeight*vec2(.10*sin(swirl+uTime*.7), .05*cos(swirl*1.3)+.10*(r3-.3));

  // A voice: columns of sand swell and sink around the centre line.
  float voice = .16 + 1.05*abs(sin(b.x*.019-uTime*4.3)*sin(b.x*.0071+uTime*2.1)) + .25*abs(sin(b.x*.052+uTime*6.7));
  target.y = mix(target.y, uPulse.y+(target.y-uPulse.y)*voice, uPulse.x*e);

  vec2 p = aState.xy + mix(uShiftFrom,uShiftTo,e);
  vec2 v = aState.zw;
  float heat = max(aHeat, uKick*(.35+.65*r2));

  // Pointer: drag grains along the stroke and shove them off to its sides.
  vec2 d = p-uPtr;
  float speed = length(uPtrV);
  float dist = length(d)+.001;
  float reach = uReach*(.75+.5*r1);
  float f = exp(-(dist*dist)/(reach*reach)) * smoothstep(20.,260.,speed);
  vec2 stroke = uPtrV/max(speed,1.);
  float side = sign(dot(d,vec2(-stroke.y,stroke.x))+.001);
  vec2 shove = stroke*speed*(.12+.38*r2) + vec2(-stroke.y,stroke.x)*side*speed*(.16+.4*r3) + d/dist*speed*.12;
  v = mix(v, shove, clamp(f*1.1,0.,1.));
  heat = max(heat, min(f*1.6,1.));

  // Press: a puff outward.
  vec2 bd = p-uBurst.xy;
  float bl = length(bd)+.001;
  float bf = uBurst.z*exp(-(bl*bl)/(uReach*uReach*7.));
  v += bd/bl*bf*(300.+900.*r2);
  heat = max(heat, min(bf*1.4,1.));

  float loose = smoothstep(0.,.75,heat);
  float k = mix(95., 1.2, loose);
  float c = mix(19., 6.5, loose);
  v += ((target-p)*k - v*c)*uDt;
  p += v*uDt;
  heat = max(0., heat - uDt*(.30+.55*r3));

  // Reduced motion: the first shape is simply there, without the pour.
  if (uSnap > .5) { p = target; v = vec2(0.); heat = 0.; }

  vState = vec4(p,v);
  vHeat = heat;
}`;

const EMPTY_FS = `#version 300 es
precision lowp float;
void main(){}`;

const DRAW_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 aState;
layout(location=1) in float aHeat;
uniform vec2 uView;
uniform float uSize, uDpr;
uniform vec3 uInk, uTint, uGold;
out vec3 vColor;
out float vR;
float hash(float n){ return fract(sin(n*91.3458)*47453.5453); }
void main(){
  float id = float(gl_VertexID);
  float r1 = hash(id), r2 = hash(id+7.31);
  vec2 c = aState.xy/uView*2.-1.;
  gl_Position = vec4(c.x,-c.y,0.,1.);
  float moving = max(smoothstep(.02,.5,aHeat), smoothstep(160.,900.,length(aState.zw))*.7);
  float size = max(uSize*(.72+.56*r1), .8)*(1.+.35*moving);
  gl_PointSize = size*uDpr+1.;
  vR = size*uDpr;
  vec3 still = mix(uInk,uTint,step(.8,r2)*.55);
  vColor = mix(still,uGold,moving*(.45+.55*r2));
}`;

const DRAW_FS = `#version 300 es
precision mediump float;
in vec3 vColor;
in float vR;
out vec4 o;
void main(){
  float d = length(gl_PointCoord-.5)*(vR+1.);
  float a = clamp(vR*.5-d+.5,0.,1.);
  if(a<.02) discard;
  o = vec4(vColor*a,a);
}`;

const STRIDE = 20;
type RGB = [number, number, number];

export interface Palette {
  ink: RGB;
  tint: RGB;
  gold: RGB;
}

export interface Stage {
  /** Box the shape is fitted into. The sand follows it as the page scrolls. */
  el: HTMLElement;
  shape: Shape | null;
  /** 0 while the previous shape holds, 1 once this one is fully formed. */
  enter: () => number;
  /** How strongly the shape moves like a voice, 0 to 1. */
  pulse?: () => number;
  /** Where the shape sits in its box when the proportions differ. */
  align?: { x: number; y: number };
}

interface Rect {
  x: number;
  y: number;
  w: number;
}

export class SandEngine {
  private gl: WebGL2RenderingContext;
  private update: WebGLProgram;
  private draw: WebGLProgram;
  private uniforms = new Map<WebGLProgram, Record<string, WebGLUniformLocation>>();
  private buffers: WebGLBuffer[] = [];
  private vaos: WebGLVertexArrayObject[] = [];
  private feedback: WebGLTransformFeedback;
  private textures = new Map<Shape, WebGLTexture>();
  private flip = 0;
  private stages: Stage[] = [];
  private rects = new Map<Stage, Rect>();
  private raf = 0;
  private last = 0;
  private size = { w: 0, h: 0, dpr: 1 };
  private ptr = { x: -9999, y: -9999, vx: 0, vy: 0, tx: -9999, ty: -9999, seen: false };
  private burst = { x: 0, y: 0, power: 0 };
  private kick = 0;
  private born = 0;
  private ghost = true;
  private palette: Palette;

  constructor(
    private canvas: HTMLCanvasElement,
    private count: number,
    palette: Palette,
    private calm: boolean,
  ) {
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: "high-performance",
    });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
    this.palette = palette;
    this.update = this.program(UPDATE_VS, EMPTY_FS, ["vState", "vHeat"]);
    this.draw = this.program(DRAW_VS, DRAW_FS);
    for (let i = 0; i < 2; i++) {
      const buf = gl.createBuffer()!;
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, count * STRIDE, gl.DYNAMIC_COPY);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, STRIDE, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 1, gl.FLOAT, false, STRIDE, 16);
      this.buffers.push(buf);
      this.vaos.push(vao);
    }
    gl.bindVertexArray(null);
    this.feedback = gl.createTransformFeedback()!;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.resize();
    this.pour();
  }

  setStages(stages: Stage[]) {
    this.stages = stages;
    this.rects.clear();
  }

  setPalette(palette: Palette) {
    this.palette = palette;
  }

  /** Loosen every grain so the next shape is reached as a flow, not a jump. */
  stir(amount: number) {
    if (!this.calm) this.kick = amount;
  }

  pointer(x: number, y: number) {
    const p = this.ptr;
    this.ghost = false;
    if (!p.seen) {
      p.x = x;
      p.y = y;
      p.seen = true;
    }
    p.tx = x;
    p.ty = y;
  }

  pointerGone() {
    this.ptr.seen = false;
  }

  press(x: number, y: number) {
    this.burst = { x, y, power: 1 };
  }

  resize() {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === this.size.w && h === this.size.h && dpr === this.size.dpr) return;
    this.size = { w, h, dpr };
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.rects.clear();
  }

  start() {
    if (this.raf) return;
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
    const gl = this.gl;
    this.buffers.forEach((b) => gl.deleteBuffer(b));
    this.vaos.forEach((v) => gl.deleteVertexArray(v));
    this.textures.forEach((t) => gl.deleteTexture(t));
    gl.deleteTransformFeedback(this.feedback);
    gl.deleteProgram(this.update);
    gl.deleteProgram(this.draw);
  }

  /** Everything starts as a dune along the bottom of the window. */
  private pour() {
    const { w, h } = this.size;
    const data = new Float32Array(this.count * 5);
    for (let i = 0; i < this.count; i++) {
      const x = i / this.count;
      const crest = 0.05 + 0.13 * Math.exp(-(((x - 0.64) / 0.2) ** 2)) + 0.02 * Math.sin(x * 9);
      data[i * 5] = (x + (Math.random() - 0.5) * 0.05) * w;
      data[i * 5 + 1] = h * (1.02 - crest * Math.sqrt(Math.random()));
      data[i * 5 + 4] = this.calm ? 0 : 0.35 + 0.65 * Math.random();
    }
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.buffers[0]);
    this.gl.bufferSubData(this.gl.ARRAY_BUFFER, 0, data);
    // WebGL2 rejects transform feedback into a buffer that is bound anywhere else.
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null);
    this.flip = 0;
  }

  private fit(stage: Stage): Rect {
    const box = stage.el.getBoundingClientRect();
    const aspect = stage.shape!.aspect;
    const w = Math.min(box.width, box.height / aspect);
    const { x, y } = stage.align ?? { x: 0.5, y: 0.5 };
    return { x: box.left + (box.width - w) * x, y: box.top + (box.height - w * aspect) * y, w };
  }

  private voice = 0;

  /** True while something opaque hides the whole canvas. */
  covered: () => boolean = () => false;

  private frame(now: number) {
    if (this.born && this.covered()) {
      this.last = now;
      return;
    }
    const dt = Math.min((now - this.last) / 1000, 1 / 30);
    this.last = now;
    const live = this.stages.filter((s) => s.shape);
    if (!live.length || dt <= 0) return;
    const snap = this.calm && !this.born;
    if (!this.born) this.born = now;

    let i = 0;
    let mix = 1;
    for (let j = 1; j < live.length; j++) {
      const t = live[j].enter();
      if (t <= 0) break;
      i = j;
      mix = t;
    }
    const to = live[i];
    const from = live[Math.max(i - 1, 0)];
    const { h } = this.size;

    const rectTo = this.fit(to);
    const rectFrom = this.fit(from);
    // A shape far above the window still pours in from just out of sight.
    rectFrom.y = Math.max(rectFrom.y, -h * 1.1 - rectFrom.w * from.shape!.aspect * 0.4);
    const shift = (s: Stage, r: Rect) => {
      const prev = this.rects.get(s) ?? r;
      return [r.x - prev.x, r.y - prev.y] as const;
    };
    const shiftTo = shift(to, rectTo);
    const shiftFrom = shift(from, rectFrom);
    this.rects.clear();
    this.rects.set(from, rectFrom);
    this.rects.set(to, rectTo);

    // Nothing on screen and nothing in flight: skip the GPU work.
    const away = (r: Rect, s: Stage) => r.y > h * 1.15 || r.y + r.w * s.shape!.aspect < -h * 0.15;
    const idle = mix >= 1 && away(rectTo, to);

    this.stepPointer(now, dt, rectTo, to);
    const gl = this.gl;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const u = this.uniforms.get(this.update)!;
    gl.useProgram(this.update);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture(from.shape!));
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.texture(to.shape!));
    gl.uniform1i(u.uFrom, 0);
    gl.uniform1i(u.uTo, 1);
    gl.uniform3f(u.uRectFrom, rectFrom.x, rectFrom.y, rectFrom.w);
    gl.uniform3f(u.uRectTo, rectTo.x, rectTo.y, rectTo.w);
    gl.uniform2f(u.uShiftFrom, ...shiftFrom);
    gl.uniform2f(u.uShiftTo, ...shiftTo);
    gl.uniform1f(u.uMix, mix);
    gl.uniform1f(u.uDt, dt);
    gl.uniform1f(u.uTime, now / 1000);
    gl.uniform1f(u.uHeight, h);
    gl.uniform1f(u.uCount, this.count);
    gl.uniform1f(u.uKick, this.kick);
    gl.uniform1f(u.uCalm, this.calm ? 0 : 1);
    const voice = this.calm ? 0 : (to.pulse?.() ?? 0);
    this.voice += (voice - this.voice) * Math.min(1, dt * 6);
    gl.uniform2f(u.uPulse, this.voice, rectTo.y + (rectTo.w * to.shape!.aspect) / 2);
    gl.uniform1f(u.uSnap, snap ? 1 : 0);
    gl.uniform1f(u.uReach, Math.max(38, Math.min(74, this.size.w * 0.05)));
    gl.uniform2f(u.uPtr, this.ptr.x, this.ptr.y);
    gl.uniform2f(u.uPtrV, this.ptr.vx, this.ptr.vy);
    gl.uniform3f(u.uBurst, this.burst.x, this.burst.y, this.burst.power);
    this.kick = 0;
    this.burst.power = 0;

    const next = 1 - this.flip;
    gl.bindVertexArray(this.vaos[this.flip]);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, this.feedback);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, this.buffers[next]);
    gl.enable(gl.RASTERIZER_DISCARD);
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArrays(gl.POINTS, 0, this.count);
    gl.endTransformFeedback();
    gl.disable(gl.RASTERIZER_DISCARD);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
    this.flip = next;
    if (idle) return;

    const d = this.uniforms.get(this.draw)!;
    gl.useProgram(this.draw);
    gl.bindVertexArray(this.vaos[this.flip]);
    gl.uniform2f(d.uView, this.size.w, h);
    gl.uniform1f(d.uDpr, this.size.dpr);
    // Grain size follows how wide the portrait is drawn, so tone stays constant.
    const width = rectFrom.w + (rectTo.w - rectFrom.w) * mix;
    const grain = 0.00205 * width * Math.sqrt(72000 / this.count);
    gl.uniform1f(d.uSize, Math.min(Math.max(grain, 1.05), 2.6));
    gl.uniform3f(d.uInk, ...this.palette.ink);
    gl.uniform3f(d.uTint, ...this.palette.tint);
    gl.uniform3f(d.uGold, ...this.palette.gold);
    gl.drawArrays(gl.POINTS, 0, this.count);
    gl.bindVertexArray(null);
  }

  private stepPointer(now: number, dt: number, rect: Rect, stage: Stage) {
    const p = this.ptr;
    // Until someone touches the sand, one unseen finger shows that it moves.
    if (this.ghost && !this.calm) {
      const t = (now - this.born) / 1000 - 3.1;
      if (t > 0 && t < 1.15) {
        const s = t / 1.15;
        const x = rect.x + rect.w * (0.12 + 0.76 * s);
        const y = rect.y + rect.w * stage.shape!.aspect * (0.8 - 0.22 * Math.sin(s * 3.1));
        p.vx = (x - (p.seen ? p.x : x)) / dt;
        p.vy = (y - (p.seen ? p.y : y)) / dt;
        p.x = x;
        p.y = y;
        p.seen = true;
        return;
      }
      if (t >= 1.15) {
        this.ghost = false;
        p.seen = false;
      }
    }
    if (!p.seen) {
      p.vx = p.vy = 0;
      p.x = p.y = -9999;
      return;
    }
    const ease = 1 - Math.exp(-dt * 26);
    const nx = p.x + (p.tx - p.x) * ease;
    const ny = p.y + (p.ty - p.y) * ease;
    const cap = 2200;
    p.vx = Math.max(-cap, Math.min(cap, (nx - p.x) / dt));
    p.vy = Math.max(-cap, Math.min(cap, (ny - p.y) / dt));
    p.x = nx;
    p.y = ny;
  }

  private texture(shape: Shape): WebGLTexture {
    const found = this.textures.get(shape);
    if (found) return found;
    const gl = this.gl;
    const side = 512;
    const rows = Math.ceil(this.count / side);
    const data = new Float32Array(side * rows * 2);
    const n = shape.points.length / 2;
    for (let i = 0; i < this.count; i++) {
      const j = n === this.count ? i : Math.floor((i / this.count) * n);
      data[i * 2] = shape.points[j * 2];
      data[i * 2 + 1] = shape.points[j * 2 + 1];
    }
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, side, rows, 0, gl.RG, gl.FLOAT, data);
    for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) {
      gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST);
    }
    this.textures.set(shape, tex);
    return tex;
  }

  private program(vs: string, fs: string, varyings?: string[]): WebGLProgram {
    const gl = this.gl;
    const prog = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(sh) ?? "Shader failed to compile");
      }
      gl.attachShader(prog, sh);
    }
    if (varyings) gl.transformFeedbackVaryings(prog, varyings, gl.INTERLEAVED_ATTRIBS);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(prog) ?? "Program failed to link");
    }
    const found: Record<string, WebGLUniformLocation> = {};
    const n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const name = gl.getActiveUniform(prog, i)!.name;
      found[name] = gl.getUniformLocation(prog, name)!;
    }
    this.uniforms.set(prog, found);
    return prog;
  }
}
