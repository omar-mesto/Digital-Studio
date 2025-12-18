import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

import vertexShader from '../../assets/shaders/hero/heroVertex.glsl?raw'
import fragmentShader from '../../assets/shaders/hero/heroFragment.glsl?raw'

type HeroUniforms = {
  uTime: { value: number }
  uColor1: { value: THREE.Color }
  uColor2: { value: THREE.Color }
  uMouse: { value: THREE.Vector2 }
}

export function createCinematicScene(canvas: HTMLCanvasElement) {
  const scene = new THREE.Scene()

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  )
  camera.position.z = 4

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  })

  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const geometry = new THREE.PlaneGeometry(8, 5, 128, 128)

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color('#4e6ef2') },
      uColor2: { value: new THREE.Color('#9f5ef7') },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) }
    },
    side: THREE.DoubleSide,
    transparent: true
  }) as THREE.ShaderMaterial & { uniforms: HeroUniforms }

  const plane = new THREE.Mesh(geometry, material)
  scene.add(plane)

  const particlesCount = 1500
  const positions = new Float32Array(particlesCount * 3)

  for (let i = 0; i < positions.length; i++) {
    positions[i] = (Math.random() - 0.5) * 10
  }

  const particlesGeometry = new THREE.BufferGeometry()
  particlesGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
  )

  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.04,
    color: '#b699ff',
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })

  const particles = new THREE.Points(
    particlesGeometry,
    particlesMaterial
  )
  scene.add(particles)

  const light = new THREE.PointLight(0xffffff, 1.2)
  light.position.set(2, 3, 4)
  scene.add(light)

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.8,
    0.5,
    0.3
  )
  composer.addPass(bloomPass)

  const mouse = new THREE.Vector2(0, 0)

  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
    mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2

    material.uniforms.uMouse.value.set(
      e.clientX / window.innerWidth,
      1 - e.clientY / window.innerHeight
    )
  })

  const clock = new THREE.Clock()

  const animate = () => {
    const time = clock.getElapsedTime()
    material.uniforms.uTime.value = time

    particles.rotation.y += 0.0015
    particles.position.y = Math.sin(time * 0.3) * 0.1

    camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.03
    camera.position.y += (mouse.y * 1.2 - camera.position.y) * 0.03
    camera.lookAt(0, 0, 0)

    composer.render()
    requestAnimationFrame(animate)
  }

  window.addEventListener('resize', () => {
    const w = window.innerWidth
    const h = window.innerHeight

    camera.aspect = w / h
    camera.updateProjectionMatrix()

    renderer.setSize(w, h)
    composer.setSize(w, h)
  })

  return {
    scene,
    camera,
    plane,
    material,
    composer,
    animate
  }
}
