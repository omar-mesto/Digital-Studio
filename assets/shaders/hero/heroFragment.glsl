uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec2 uMouse;

varying vec2 vUv;
varying float vWave;

void main() {
  vec3 baseColor = mix(uColor1, uColor2, vUv.y);

  float wave = sin(vUv.x * 10.0 + uTime) * 0.1 + cos(vUv.y * 10.0 + uTime * 0.5) * 0.1;

  float mouseDist = distance(vUv, uMouse);
  float ripple = smoothstep(0.15, 0.0, mouseDist) * 0.8; 

  vec3 color = baseColor + wave * 0.25 + ripple * vec3(0.8, 0.3, 1.0);
  color += smoothstep(0.3, 0.8, vUv.y + vWave * 0.5) * 0.1;

  gl_FragColor = vec4(color, 1.0);
}
