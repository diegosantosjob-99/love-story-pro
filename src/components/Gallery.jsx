import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SceneArt from './SceneArt'

const Gallery = () => {
  const containerRef = useRef(null)

  useGSAP(() => {
    gsap.to('.gallery-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      y: (i) => i % 2 === 0 ? -50 : 50,
      ease: 'none',
    })
  }, { scope: containerRef })

  const memories = [
    {
      title: 'Sunset Walk',
      caption: 'Long conversations and unhurried steps turned the end of the day into a ritual worth repeating.',
      art: 'ember',
      badge: 'Golden hour',
    },
    {
      title: 'Morning Coffee',
      caption: 'The quiet confidence of shared mornings became as meaningful as the loudest celebrations.',
      art: 'ocean',
      badge: 'Slow ritual',
    },
    {
      title: 'Wild Heart',
      caption: 'Every spontaneous plan added a little more color, bravery and joy to the way forward.',
      art: 'spark',
      badge: 'Restless energy',
    },
    {
      title: 'Summer Night',
      caption: 'Warm nights, low lights and a sense that time had gently decided to stretch itself.',
      art: 'midnight',
      badge: 'Afterglow',
    },
    {
      title: 'Laughing Out Loud',
      caption: 'The best memories often arrive disguised as the moments that were never supposed to be dramatic.',
      art: 'confetti',
      badge: 'Kept forever',
    },
    {
      title: 'Deep Connection',
      caption: 'Beyond the photos and plans, there is the quiet certainty of feeling completely understood.',
      art: 'bloom',
      badge: 'Heartline',
    },
  ]

  return (
    <section ref={containerRef} id="gallery" style={{
      background: '#0a0a0a',
      minHeight: '100svh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '10svh 5vw',
      overflow: 'hidden',
    }}>
      <h2 className="section-eyebrow" style={{
        textAlign: 'center',
        marginBottom: '6vh',
        color: 'var(--accent-strong)',
      }}>
        Memories in Motion
      </h2>
      <div className="gallery-grid">
        {memories.map((memory) => (
          <article key={memory.title} className="gallery-card">
            <div className="gallery-media">
              <SceneArt
                variant={memory.art}
                badge={memory.badge}
                ariaLabel={`${memory.title} memory artwork`}
              />
            </div>
            <div className="stacked-copy">
              <span className="gallery-kicker">Memory fragment</span>
              <h3 className="gallery-title">{memory.title}</h3>
              <p className="gallery-caption">{memory.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Gallery
