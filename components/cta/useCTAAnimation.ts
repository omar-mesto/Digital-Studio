import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCTAAnimation(section: HTMLElement) {
  const btn = section.querySelector('.cta-btn')

  gsap.from(section, {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
    },
  })

  if (btn) {
    gsap.to(btn, {
      boxShadow: '0 0 40px rgba(159,94,247,.7)',
      repeat: -1,
      yoyo: true,
      duration: 2.4,
      ease: 'sine.inOut',
    })
  }
}
