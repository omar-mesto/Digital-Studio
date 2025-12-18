import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useAboutAnimation(section: HTMLElement) {
  const text = section.querySelector('.about-text')
  const caps = section.querySelectorAll('.capability')

  if (text) {
    gsap.from(text, {
      y: 40,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
      },
    })
  }

  caps.forEach((cap, i) => {
    const valueEl = cap.querySelector('.value')
    if (!valueEl) return

    const target = Number(valueEl.textContent)
    valueEl.textContent = '0'

    gsap.to(valueEl, {
      textContent: target,
      duration: 1.6,
      delay: i * 0.15,
      ease: 'power2.out',
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
      },
    })
  })
}
