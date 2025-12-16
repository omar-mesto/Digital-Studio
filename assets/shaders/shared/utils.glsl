vec3 blendColors(vec3 color1, vec3 color2, float strength) {
  return mix(color1, color2, smoothstep(0.0, 1.0, strength));
}

vec2 distortUV(vec2 uv, float time, float intensity) {
  uv.x += sin(uv.y * 10.0 + time) * 0.02 * intensity;
  uv.y += cos(uv.x * 10.0 + time) * 0.02 * intensity;
  return uv;
}
