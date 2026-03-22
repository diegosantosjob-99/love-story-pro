import Lenis from 'lenis'
import React, { useEffect } from 'react'
import App from './App'
import gsap, { ScrollTrigger } from './lib/gsap'

function Root() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    const syncScroll = () => ScrollTrigger.update()
    let frameId = 0

    lenis.on('scroll', syncScroll)

    const raf = (time) => {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      cancelAnimationFrame(frameId)
      lenis.off('scroll', syncScroll)
      lenis.destroy()
    }
  }, [])

  return <App />
}

export default Root
