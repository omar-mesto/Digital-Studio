import gsap from 'gsap'

export function useMagneticHover(el: HTMLElement) {
  const setVars = (x: number, y: number) => {
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
  }

  const onMove = (e: MouseEvent) => {
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top

    setVars(x, y)

    const dx = x - r.width / 2
    const dy = y - r.height / 2

    gsap.to(el, {
      x: dx * 0.10,
      y: dy * 0.10,
      duration: 0.6,
      ease: 'power3.out',
    })
  }

  const onLeave = () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.35)' })
  }

  el.addEventListener('mousemove', onMove)
  el.addEventListener('mouseleave', onLeave)

  return () => {
    el.removeEventListener('mousemove', onMove)
    el.removeEventListener('mouseleave', onLeave)
  }
}
