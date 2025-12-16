import { gsap } from 'gsap'
import * as THREE from 'three'

export function useCinematicAnimation(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.4 } })

  tl.from(camera.position, {
    z: 10,
    y: 2,
    duration: 2.2,
    ease: 'power3.inOut',
  })

  tl.from(
    '.hero-title',
    { opacity: 0, y: 80, duration: 1.2 },
    '-=1.5'
  )
  tl.from('.hero-subtitle', { opacity: 0, y: 60, duration: 1 }, '-=1')
  tl.from('.hero-btn', { opacity: 0, y: 40, duration: 0.8 }, '-=0.8')

  gsap.to('.hero-title span', {
    y: 8,
    repeat: -1,
    yoyo: true,
    duration: 2.5,
    ease: 'sine.inOut',
  })

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 0.8
    const y = -(e.clientY / window.innerHeight - 0.5) * 0.8
    gsap.to(camera.position, { x, y, duration: 1, ease: 'power2.out' })
  })
}
