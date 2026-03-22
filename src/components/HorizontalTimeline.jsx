import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SceneArt from './SceneArt'

const HorizontalTimeline = () => {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)

  const timelineItems = [
    {
      date: 'FEB 2020',
      title: 'Where it began',
      art: 'spark',
      badge: 'First spark',
      text: 'A single spark opened the door to a chapter that quickly started feeling inevitable.',
    },
    {
      date: 'MAR 2020',
      title: 'First Date',
      art: 'orbit',
      badge: 'Shared orbit',
      text: 'The nervous energy gave way to laughter, rhythm and the first signs of a new routine.',
    },
    {
      date: 'JAN 2021',
      title: 'Traveling Together',
      art: 'confetti',
      badge: 'Kept for ever',
      text: 'By then, every city, room and horizon was already becoming a shared map of memories.',
    },
  ]

  const panels = timelineItems.length

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 901px)', () => {
      if (!sectionRef.current || !triggerRef.current || panels < 2) {
        return undefined
      }

      const movement = panels - 1

      const tween = gsap.to(sectionRef.current, {
        xPercent: -100 * movement,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: () => `+=${triggerRef.current.offsetWidth * movement}`,
          scrub: 0.6,
          pin: true,
          snap: 1 / movement,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      return () => tween.kill()
    })

    return () => mm.revert()
  }, { scope: triggerRef, dependencies: [panels] })

  return (
    <div ref={triggerRef} className="horizontal-outer" style={{ overflow: 'hidden' }}>
      <div
        ref={sectionRef}
        className="horizontal-inner"
        style={{
          minHeight: '100svh',
          width: `${panels * 100}vw`,
          display: 'flex',
          flexDirection: 'row',
          position: 'relative',
        }}
      >
        {timelineItems.map((item, i) => (
          <div
            key={item.date}
            className="timeline-step"
            style={{
              width: '100vw',
              minHeight: '100svh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 10vw',
              gap: '5vw'
            }}
          >
            <div className="step-content" style={{ flex: '1 1 400px', paddingRight: '5vw' }}>
              <span style={{
                color: 'var(--accent-color)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: 'bold',
                display: 'block',
                marginBottom: '2rem',
                opacity: 0.8
              }}>
                {item.date}
              </span>
              <h3 style={{ fontSize: 'clamp(2rem, 5vw, 5rem)', color: '#fff', margin: 0, lineHeight: 1.04 }}>{item.title}</h3>
              <div className="section-rule" style={{ margin: '1.5rem 0' }} />
              <p style={{
                fontSize: '1.08rem',
                color: 'var(--text-sub)',
                maxWidth: '400px',
                lineHeight: '1.6'
              }}>
                {item.text}
              </p>
            </div>
            <div className="step-visual timeline-frame" style={{
              flex: 1.2,
              minHeight: 'clamp(340px, 60svh, 560px)',
              position: 'relative',
            }}>
              <SceneArt
                variant={item.art}
                badge={item.badge}
                ariaLabel={`${item.title} memory artwork`}
              />
              <div style={{ position: 'absolute', inset: 'auto 1.5rem 1.5rem', zIndex: 5 }}>
                <span className="section-eyebrow" style={{ color: 'var(--text-main)' }}>
                  Chapter {i + 1}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HorizontalTimeline
