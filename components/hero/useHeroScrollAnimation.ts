import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import type * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

export function useHeroAnimation(
  camera: THREE.PerspectiveCamera,
  plane: THREE.Mesh,
  section: HTMLElement
) {
  if (!import.meta.client) return

  const introTl = gsap.timeline({
    defaults: { ease: 'power4.out', duration: 1.4 }
  })

  introTl.from(camera.position, {
    z: 10,
    y: 2,
    duration: 2.2,
    ease: 'power3.inOut'
  })

  introTl.from(
    '.hero-title',
    { opacity: 0, y: 80 },
    '-=1.6'
  )

  introTl.from(
    '.hero-subtitle',
    { opacity: 0, y: 60 },
    '-=1.2'
  )

  introTl.from(
    '.hero-btn',
    { opacity: 0, y: 40 },
    '-=1'
  )

  gsap.to('.hero-title span', {
    y: 8,
    repeat: -1,
    yoyo: true,
    duration: 2.5,
    ease: 'sine.inOut'
  })

  gsap.to(camera.position, {
    z: 5,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  })

  gsap.to(plane.rotation, {
    x: 0.4,
    y: 0.6,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  })
}
