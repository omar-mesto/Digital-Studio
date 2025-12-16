import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import vertexShader from '../../assets/shaders/hero/heroVertex.glsl?raw'
import fragmentShader from '../../assets/shaders/hero/heroFragment.glsl?raw'

export function createCinematicScene(canvas: HTMLCanvasElement) {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.z = 4

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const geometry = new THREE.PlaneGeometry(8, 5, 128, 128)
  const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms: {
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color('#4e6ef2') },
    uColor2: { value: new THREE.Color('#9f5ef7') },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
  },
  side: THREE.DoubleSide,
  })
  const plane = new THREE.Mesh(geometry, material)
  scene.add(plane)

  const particlesGeometry = new THREE.BufferGeometry()
  const particlesCount = 1500
  const positions = new Float32Array(particlesCount * 3)

  for (let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 10
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.04,
    transparent: true,
    opacity: 0.8,
    color: new THREE.Color('#b699ff'),
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })

  const particles = new THREE.Points(particlesGeometry, particlesMaterial)
  scene.add(particles)

  const light = new THREE.PointLight(0xffffff, 1.2)
  light.position.set(2, 3, 4)
  scene.add(light)

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.8, 0.5, 0.3)
  composer.addPass(bloomPass)

  const mouse = { x: 0, y: 0 }
  document.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
    mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2
  })

  const clock = new THREE.Clock()
  window.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth
  const y = 1.0 - e.clientY / window.innerHeight
  if (material.uniforms?.uMouse) {
    material.uniforms.uMouse.value.set(x, y)
  }
})
  const animate = () => {
    const elapsedTime = clock.getElapsedTime()

    if (material.uniforms?.uTime) {
      material.uniforms.uTime.value = elapsedTime
    }

    particles.rotation.y += 0.0015
    particles.position.y = Math.sin(elapsedTime * 0.3) * 0.1

    camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.03
    camera.position.y += (mouse.y * 1.2 - camera.position.y) * 0.03
    camera.lookAt(0, 0, 0)

    composer.render()
    requestAnimationFrame(animate)
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
    composer.setSize(window.innerWidth, window.innerHeight)
  })

  return { scene, camera, composer, animate }
}
