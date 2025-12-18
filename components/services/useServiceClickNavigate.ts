import gsap from 'gsap'
import type { Router } from 'vue-router'

export async function serviceClickNavigate(
  cardEl: HTMLElement,
  router: Router,
  to: string
) {
  await gsap.to(cardEl, {
    scale: 0.98,
    duration: 0.12,
    ease: 'power2.out',
  })

  await gsap.to(cardEl, {
    scale: 1.02,
    duration: 0.18,
    ease: 'power2.out',
  })

  await router.push(to)
}
