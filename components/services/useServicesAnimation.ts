import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useServicesAnimation(section: HTMLElement) {
  const header = section.querySelector('.services-header')
  const cards = Array.from(section.querySelectorAll<HTMLElement>('.service-card'))

  if (header) {
    gsap.from(header, {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%' },
    })
  }

  cards.forEach((card, i) => {
    const paths = card.querySelectorAll<SVGPathElement>('.svc-icon path')

    gsap.from(card, {
      y: 80,
      rotateX: -35,
      opacity: 0,
      duration: 1.1,
      ease: 'power4.out',
      delay: i * 0.06,
      scrollTrigger: { trigger: card, start: 'top 85%' },
    })

    ScrollTrigger.create({
      trigger: card,
      start: 'top 80%',
      once: true,
      onEnter: () => paths.forEach(p => (p.style.strokeDashoffset = '0')),
    })
  })
}
