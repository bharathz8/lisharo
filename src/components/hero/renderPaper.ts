// Each instance is a sheet on a closed spine. Its radial and axial vectors
// rotate half a turn around the loop, so the last edge meets the first.
const vertex = `#version 300 es
precision highp float;
uniform float seconds;
uniform float count;
uniform float released;
out vec2 sheet;
out vec3 position;
flat out float pigment;
flat out vec3 normal;
const float tau = 6.283185307;
mat2 rotate(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}
vec3 orient(vec3 v) {
  v.yz = rotate(-.67 + .22*sin(seconds*.38))*v.yz;
  v.xz = rotate(.31*cos(seconds*.27))*v.xz;
  v.xy = rotate(.46 + seconds*.092)*v.xy;
  return v;
}
void main() {
  float t = seconds;
  float a = tau * float(gl_InstanceID) / count;
  float wave = 2.*a - .45*t;
  float angle = a + .105*sin(wave);
  float twist = 1.5*a + .53*sin(wave + .8) + .37*t;
  vec3 r = vec3(cos(angle), sin(angle), 0.);
  vec3 axis = vec3(0.,0.,1.);
  vec3 spine = r*(.98+.07*cos(wave)) + axis*(.27*sin(wave+.2));
  vec3 wide = cos(twist)*r + sin(twist)*axis;
  vec3 thin = -sin(twist)*r + cos(twist)*axis;
  sheet = vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
  vec3 p = spine + sheet.x*wide*.64 + sheet.y*thin*.36;
  position = orient(p);
  normal = orient(cross(wide,thin));
  pigment = .5 + .5*cos(a + .71 + .32*t);
  float w = 1. - position.z*.095;
  gl_Position = vec4(position.xy*.51, -position.z*.25, w);
  if (float(gl_InstanceID)==released) gl_Position=vec4(2.,2.,2.,1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 sheet;
in vec3 position;
flat in float pigment;
flat in vec3 normal;
out vec4 color;
void main() {
  vec3 n = gl_FrontFacing ? normal : -normal;
  vec3 key = normalize(vec3(-.6,.87,.45));
  float light = dot(key,n);
  float sky = .52 + .23*position.y + .19*position.z;
  float depth = min(.64*(1.-abs(sheet.x)), .36*(1.-abs(sheet.y)));
  float occlusion = .24 + .76*exp(-depth*12.);
  vec3 paper = mix(vec3(.34,.012,.07),vec3(.86,.09,.16),smoothstep(.0,.33,pigment));
  paper = mix(paper,vec3(1.,.46,.28),smoothstep(.33,.61,pigment));
  paper = mix(paper,vec3(1.,.86,.64),smoothstep(.61,.8,pigment));
  paper = mix(paper,vec3(1.,.953,.865),smoothstep(.8,1.,pigment));
  float metal = 1.-smoothstep(.035,.045,abs(pigment-.655));
  float shine = pow(abs(dot(n,normalize(key+vec3(0.,0.,1.)))),14.);
  vec3 ink = paper * (.52 + .27*light + .57*sky) * occlusion;
  vec3 gold = vec3(1.,.68,.29)*(.32+.5*sky+1.3*shine)*occlusion;
  ink = mix(ink,gold,metal);
  vec2 distancePx = (1.-abs(sheet))/max(fwidth(sheet),vec2(.00001));
  float edge = 1.-smoothstep(.1,1.25,min(distancePx.x,distancePx.y));
  vec3 rim = mix(paper,vec3(1.,.83,.59),.18) * (.77+.67*sky);
  ink = mix(ink,rim,edge*.9);
  float tooth=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  color = vec4(ink+(tooth-.5)*.039,1.);
}`;

export function renderPaper(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;
  const gl = context;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const time = gl.getUniformLocation(program,"seconds");
  const released = gl.getUniformLocation(program,"released");
  gl.uniform1f(released,-1);
  const sheets = 156;
  gl.uniform1f(gl.getUniformLocation(program,"count"),sheets);

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let elapsed = .9; // Match the server-rendered poster.
  let previous = 0;
  let nextPaint = 0;
  let frame = 0;
  let visible = false;
  let quality = 1;
  let slow = 0;
  // Project the same spine and orientation as the vertex shader, once per departure.
  function release() {
    const t=elapsed;
    const {sin,cos}=Math;
    const rotate=(x:number,y:number,a:number)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
    let best = -Infinity;
    let origin = { x:.4, y:.7, index:0 };
    for (let i=0;i<sheets;i++) {
      const a=2*Math.PI*i/sheets;
      const wave=2*a-.45*t;
      const angle=a+.105*sin(wave);
      const r=.98+.07*cos(wave);
      let x=r*cos(angle), y=r*sin(angle), z=.27*sin(wave+.2);
      [y,z]=rotate(y,z,-.67+.22*sin(t*.38));
      [x,z]=rotate(x,z,.31*cos(t*.27));
      [x,y]=rotate(x,y,.46+t*.092);
      const score=z-.62*y-.4*x+.18*cos(a+.71+.32*t);
      if (score>best) {
        best=score;
        origin={x:.5+.255*x/(1-.095*z),y:.5-.255*y/(1-.095*z),index:i};
      }
    }
    gl.uniform1f(released,origin.index);
    return origin;
  }
  function reset() { gl.uniform1f(released,-1); }
  Object.assign(canvas,{release,reset});
  function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(time,elapsed);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,sheets);
  }
  function animate(now: number) {
    const delta=now-previous;
    if (now < nextPaint - 1) {
      frame=requestAnimationFrame(animate);
      return;
    }
    if (previous) elapsed += Math.min(delta,100)/(reducedMotion.matches ? 4800 : 1450);
    nextPaint = Math.max(now, nextPaint + 1000/60);
    previous = now;
    slow=delta>38 ? slow+1 : Math.max(0,slow-1);
    if (slow>9 && quality>.55) {
      quality*=.74;
      slow=0;
      resize();
    } else draw();
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    nextPaint = 0;
    if (visible && !document.hidden) {
      frame = requestAnimationFrame(animate);
    }
  }
  function resize() {
    const size = Math.ceil(Math.min(1050,canvas.clientWidth*Math.min(1.75,devicePixelRatio))*quality);
    canvas.width = canvas.height = size;
    gl.viewport(0,0,size,size);
    if (visible && !document.hidden) draw();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const sizes = new ResizeObserver(resize);
  resize();
  sizes.observe(canvas);
  observer.observe(canvas);
  document.addEventListener("visibilitychange",sync);
  return {
    dispose() {
      observer.disconnect();
      sizes.disconnect();
      document.removeEventListener("visibilitychange",sync);
      cancelAnimationFrame(frame);
      Reflect.deleteProperty(canvas,"release");
      Reflect.deleteProperty(canvas,"reset");
      gl.deleteProgram(program);
    }
  };
}
