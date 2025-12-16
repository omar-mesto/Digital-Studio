import { defineNuxtPlugin } from '#app'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin(() => {
  if (process.client) {
    ScrollTrigger.refresh()
  }
})
