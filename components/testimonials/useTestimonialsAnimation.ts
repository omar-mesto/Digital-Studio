import gsap from 'gsap'

export function useTestimonialsAnimation(
  container: HTMLElement,
  items: HTMLElement[]
) {
  let index = 0

  items.forEach((el, i) => {
    gsap.set(el, { opacity: i === 0 ? 1 : 0, y: 0 })
  })

  const btn = container.querySelector<HTMLElement>('.cta-btn')

  if (btn) {
    gsap.to(btn, {
      boxShadow: '0 0 40px rgba(159,94,247,.7)',
      repeat: -1,
      yoyo: true,
      duration: 2.4,
      ease: 'sine.inOut',
    })
  }

  const show = (next: number) => {
    const current = items[index]
    const target = items[next]

    if (!current || !target) return

    gsap.to(current, {
      opacity: 0,
      y: -20,
      duration: 0.6,
      ease: 'power3.inOut',
    })

    gsap.fromTo(
      target,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.2,
        ease: 'power3.out',
      }
    )

    index = next
  }

  setInterval(() => {
    const next = (index + 1) % items.length
    show(next)
  }, 2000)
}
