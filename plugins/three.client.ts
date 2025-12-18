import * as THREE from 'three'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.provide('THREE', THREE)
})
