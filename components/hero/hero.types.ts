import type * as THREE from 'three'
import type { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import type { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'

export interface HeroSceneObjects {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  composer: EffectComposer
  filmPass: ShaderPass
  chromaticPass?: ShaderPass
  mesh: THREE.Mesh
}

export interface HeroAnimationConfig {
  rotationSpeed: number
  floatIntensity: number
}
