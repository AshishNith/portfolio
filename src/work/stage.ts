/**
 * The ground of the projects stage. Each client has a colour, and between
 * clients the whole colour is blown away as grains. Nothing else is drawn here:
 * the work itself is plain HTML on top.
 */

const VS = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0.,1.); }`;

const FS = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uReveal, uHide, uCell;
uniform vec3 uColor, uGold;
out vec4 o;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
const float BAND=.34;
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  vec2 cell=floor(gl_FragCoord.xy/uCell);
  float h=hash(cell);
  float front=.62*uv.x+.12*uv.y+.26*noise(uv*vec2(5.,3.)+2.);
  float on=(uReveal*(1.+2.2*BAND)-front)/BAND;
  float off=(uHide*(1.+2.2*BAND)-front)/BAND;
  if(h>on || h<=off) discard;
  // Grains near the moving front catch the light.
  float near=max(1.-smoothstep(0.,1.1,abs(on-.35)), (1.-smoothstep(0.,1.1,abs(off-.35)))*min(1.,uHide*12.));
  o=vec4(mix(uColor,uGold,near*step(.45,hash(cell+7.))*.85),1.);
}`;

const GOLD: RGB = [0.965, 0.78, 0.267];

export type RGB = [number, number, number];

/** How far into the stage the page has scrolled. */
export interface Position {
  /** 0 before the stage arrives, 1 once the first colour fills it. */
  enter: number;
  /** Scenes scrolled, from 0; each whole number is one scene. */
  at: number;
  /** 0 while the last scene holds, 1 once it has blown away. */
  leave: number;
}

/** The change from one scene to the next, in scenes around its whole number. */
export const BLOW = { from: -0.24, to: 0.08 };

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => t * t * (3 - 2 * t);

export class WorkStage {
  private gl: WebGL2RenderingContext;
  private program: WebGLProgram;
  private vao: WebGLVertexArrayObject;
  private u: Record<string, WebGLUniformLocation> = {};
  private raf = 0;
  private seen = "";

  constructor(
    private canvas: HTMLCanvasElement,
    private grounds: RGB[],
    private where: () => Position,
  ) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
    if (!gl) throw new Error("WebGL2 is not available");
    this.gl = gl;
    const prog = (this.program = gl.createProgram()!);
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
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
    for (const name of ["uRes", "uReveal", "uHide", "uCell", "uColor", "uGold"]) this.u[name] = gl.getUniformLocation(prog, name)!;
    this.vao = gl.createVertexArray()!;
    this.resize();
  }

  resize() {
    // Grains are two pixels wide, so more than this is wasted work.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(this.canvas.clientWidth * dpr);
    const h = Math.round(this.canvas.clientHeight * dpr);
    if (this.canvas.width === w && this.canvas.height === h) return;
    this.canvas.width = w;
    this.canvas.height = h;
    this.seen = "";
  }

  start() {
    if (this.raf) return;
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      this.frame();
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  destroy() {
    this.stop();
    this.gl.deleteVertexArray(this.vao);
    this.gl.deleteProgram(this.program);
  }

  private frame() {
    const { enter, at, leave } = this.where();
    const last = this.grounds.length - 1;
    const layers = this.grounds
      .map((ground, i) => ({
        ground,
        show: i === 0 ? enter : ease(clamp((at - i - BLOW.from) / (BLOW.to - BLOW.from))),
        hide: i === last ? leave : 0,
      }))
      .filter((l) => l.show > 0);
    // A layer that has filled the screen replaces the ones below it, for good:
    // when the last one blows away, the page shows through, not the scene before.
    const drawn = layers.slice(Math.max(0, layers.map((l) => l.show >= 1).lastIndexOf(true)));

    // Nothing moved since the last frame: what is on the canvas still stands.
    const state = drawn.map((l) => `${l.ground} ${l.show.toFixed(4)} ${l.hide.toFixed(4)}`).join();
    if (state === this.seen) return;
    this.seen = state;

    const { gl, u } = this;
    const { width: w, height: h } = this.canvas;
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);
    gl.uniform2f(u.uRes, w, h);
    gl.uniform1f(u.uCell, Math.max(2, Math.round((w / this.canvas.clientWidth) * 2)));
    gl.uniform3f(u.uGold, ...GOLD);
    for (const { ground, show, hide } of drawn) {
      if (show >= 1 && hide <= 0) {
        gl.clearColor(...ground, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        continue;
      }
      gl.uniform1f(u.uReveal, show);
      gl.uniform1f(u.uHide, hide);
      gl.uniform3f(u.uColor, ...ground);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
}
