// A tube swept along three parametric curves. All three share one topology,
// so the vertices can follow the spine as it changes shape.
const vertex = `#version 300 es
precision highp float;
uniform vec3 weights;
uniform vec3 angles;
uniform float time;
uniform float strand;
out vec3 normal, tangent, position;
out vec2 uv;
const float tau = 6.2831853;

vec3 curve(float u) {
  float r = 132. + 48. * cos(3.*u+.5);
  vec3 knot = vec3(r*cos(2.*u), r*sin(2.*u), 90.*sin(3.*u+.5));
  vec3 helix = vec3(154.*cos(u), 102.*sin(2.*u), 94.*sin(u));
  vec3 orbit = vec3(148.*cos(u), 148.*sin(u), 75.*sin(4.*u+time*.26));
  return mat3(knot,helix,orbit) * weights;
}
mat2 turn(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec3 rotate(vec3 p) {
  p.yz = turn(angles.x) * p.yz;
  p.xz = turn(angles.y) * p.xz;
  p.xy = turn(angles.z) * p.xy;
  return p;
}
void main() {
  // Each strip connects two neighbouring rings of the sweep.
  int ring = gl_VertexID / 98;
  float u = float(ring + gl_VertexID % 2) / 288. * tau;
  float v = float((gl_VertexID % 98) / 2) / 48. * tau;
  if (strand > 0.) {
    u = float(gl_VertexID) / 288. * tau;
    v = strand*2.4;
  }
  vec3 t = normalize(curve(u+.001)-curve(u-.001));
  vec3 n = normalize(vec3(-t.y,t.x,.0001));
  vec3 b = cross(t,n);
  float twist = 3.*u + time*.34 + .45*sin(u*5.-time*.5);
  float radius = 1. + .13*sin(3.*u+time*.5) + .04*cos(7.*u-time*.7);
  vec2 shape = vec2(53.,37.);
  vec2 axis = vec2(cos(v),sin(v));
  vec2 offset = turn(twist) * (axis*shape);
  vec2 norm = turn(twist) * (axis/shape);
  vec3 delta = (n*offset.x+b*offset.y)*radius;
  if(strand > 0.) delta *= 1.32 + .42*sin(strand*8.+u*2.+time*.3);
  position = rotate(curve(u)+delta);
  tangent = rotate(t);
  normal = rotate(normalize(n*norm.x+b*norm.y));
  uv = vec2(u, v);
  float scale = 1080./(1080.-position.z);
  gl_Position = vec4(position.xy * vec2(1.,-1.) * scale / 313., -position.z/400., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform vec3 weights;
uniform float strand;
uniform float time;
uniform float light;
in vec3 normal, tangent, position;
in vec2 uv;
out vec4 color;

float band(float v, float w) {
  return exp(-abs(v)*w);
}
void main() {
  vec3 blue = vec3(.046,.197,.98);
  vec3 edge = vec3(.26,.79,1.);
  vec3 tint = vec3(.38,.126,1.);
  vec3 base = mat3(blue,vec3(1.,.18,.045),vec3(.015,.72,.69))*weights;
  edge = mat3(edge,vec3(1.,.79,.33),vec3(.47,1.,.82))*weights;
  tint = mat3(tint,vec3(.98,.06,.34),vec3(.15,.3,1.))*weights;
  if(strand > 0.) {
    float pulse = .5+.5*sin(uv.x*3.-time+strand);
    color = vec4(mix(edge,base,pulse), .13+.32*pulse);
    return;
  }
  vec3 eye = normalize(vec3(0.,0.,1080.)-position);
  vec3 n = normalize(normal);
  vec3 t = normalize(tangent);
  vec3 across = normalize(cross(t,n));
  float rim = 1.-clamp(dot(n,eye),0.,1.);
  float phase = uv.y*76.;
  float atten = 1.-smoothstep(1.,4.5,fwidth(phase));
  float ridge = sin(phase)*atten;
  vec3 ref = reflect(-eye,normalize(n + across * (.056*ridge + .08*sin(uv.y*6.+time))));
  float sweep = dot(ref,vec3(.6,.7,.36)) + .15*sin(uv.x*4.-time*.64);
  float glow = band(sweep-.37,4.);
  float highlight = band(sweep-.45,34.) + .56*band(sweep+.78,26.);
  float sky = dot(ref,vec3(-.4,.13,.9));
  float seam = band(sky-.32,13.);
  float side = .5+.5*cos(uv.y*3.+uv.x*4.-time*.5);
  vec3 ink = mix(vec3(.012,.012,.055),base,.09 + .06*light);
  vec3 c = ink + mix(tint,base,side)*(.035+.67*glow+.34*side+.33*sky);
  c += mix(base,edge,side)*(.75*seam+.6*glow*glow);
  c += vec3(.85,.96,1.) * highlight * (.45+.74*glow);
  c += edge * pow(rim,2.) * .69 + vec3(.77,.87,1.) * pow(rim,6.);
  c += .44 * edge * band(sky+.2,32.);
  c *= .93 + .14*ridge;
  c += mix(edge,vec3(1.),.36)*pow(.5+.5*ridge,8.)*.41;
  // Cool the receding strands to make the crossings readable.
  float depth = smoothstep(-157.,127.,position.z);
  c *= .32 + .79*depth;
  c += edge*.38*band(sin(uv.x*3.-time*.7),6.)*glow;
  color = vec4(c,1.);
}`;

export function createCrystal(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFuncSeparate(
    gl.SRC_ALPHA,
    gl.ONE_MINUS_SRC_ALPHA,
    gl.ONE,
    gl.ONE_MINUS_SRC_ALPHA,
  );
  const uniform = (name) => gl.getUniformLocation(program, name);
  const weights = uniform("weights"),
    angles = uniform("angles"),
    strand = uniform("strand"),
    time = uniform("time"),
    light = uniform("light");
  return {
    draw(mix, seconds, rotation, bright) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(time, seconds);
      gl.uniform1f(light, bright ? 1 : 0);
      gl.uniform3fv(weights, mix);
      gl.uniform3fv(angles, rotation);
      gl.uniform1f(strand, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 288 * 98);
      gl.enable(gl.BLEND);
      for (let i = 1; i <= 7; i++) {
        gl.uniform1f(strand, i);
        gl.drawArrays(gl.LINE_STRIP, 0, 289);
      }
      gl.disable(gl.BLEND);
    },
    dispose() {
      gl.deleteProgram(program);
    },
  };
}
