import gsap from 'gsap'
import type * as THREE from 'three'

export function useCinematicAnimation(
  camera: THREE.PerspectiveCamera
) {
  const tl = gsap.timeline({
    defaults: { ease: 'power4.out', duration: 1.4 }
  })

  tl.from(camera.position, {
    z: 10,
    y: 2,
    duration: 2.2,
    ease: 'power3.inOut'
  })

  tl.from(
    '.hero-title',
    { opacity: 0, y: 80, duration: 1.5 },
    '-=1.5'
  )

  tl.from(
    '.hero-subtitle',
    { opacity: 0, y: 60, duration: 1 },
    '-=1'
  )

  tl.from(
    '.hero-btn',
    { opacity: 0, y: 40, duration: 0.8 },
    '-=1'
  )

  gsap.to('.hero-title span', {
    y: 8,
    repeat: -1,
    yoyo: true,
    duration: 2.5,
    ease: 'sine.inOut'
  })
}
