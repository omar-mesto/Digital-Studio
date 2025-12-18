import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePortfolioAnimation(section: HTMLElement) {
  const header = section.querySelector('.portfolio-header')
  const cards = section.querySelectorAll<HTMLElement>('.project-card')

  if (header) {
    gsap.from(header, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%'
      }
    })
  }

  gsap.from(cards, {
    y: 90,
    rotateX: -35,
    opacity: 0,
    duration: 1.2,
    ease: 'power4.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: section,
      start: 'top 75%'
    }
  })
}
