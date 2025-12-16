uniform float uTime;
uniform vec2 uMouse;

varying vec2 vUv;
varying float vWave;

void main() {
  vUv = uv;

  float waveX = sin(position.x * 2.0 + uTime * 1.2) * 0.15;
  float waveY = cos(position.y * 2.0 + uTime * 1.4) * 0.15;

  float mouseDist = distance(uv, uMouse);
  float mouseEffect = exp(-mouseDist * 10.0) * 0.4; 

  vec3 newPosition = position + normal * (waveX + waveY + mouseEffect) * 0.3;

  vWave = waveX + waveY + mouseEffect;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
