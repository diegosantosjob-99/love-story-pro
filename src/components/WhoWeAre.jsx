import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SceneArt from './SceneArt'

const WhoWeAre = () => {
  const containerRef = useRef(null)

  useGSAP(() => {
    gsap.to('.who-image-wrap', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      yPercent: -8,
      ease: 'none',
    })

    gsap.from('.who-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 100,
      stagger: 0.2,
      duration: 1.2,
      ease: 'power3.out',
    })
  }, { scope: containerRef })

  const people = [
    {
      role: 'HE',
      name: 'DIEGO',
      desc: 'A restless romantic with a cinematic eye for details, always looking for the beauty hiding inside ordinary days.',
      art: 'ember',
      label: 'Warmth and patience',
    },
    {
      role: 'SHE',
      name: 'ANA',
      desc: 'The calm center of the story, carrying grace, instinct and a light that changes the tone of every chapter.',
      art: 'ocean',
      label: 'Calm and wonder',
    },
  ]

  return (
    <section ref={containerRef} id="who-we-are" style={{ background: '#0a0a0a', overflow: 'hidden' }}>
      <div className="who-container">
        {people.map((p, i) => (
          <div key={p.name} className="who-card" style={{
            display: 'flex',
            flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5vw',
            width: '100%',
            minHeight: '100svh',
            padding: '10svh 5vw',
          }}>
            <div className="who-info stacked-copy" style={{
              flex: '1 1 400px',
              maxWidth: '500px',
              textAlign: i % 2 === 0 ? 'left' : 'right',
              padding: '2rem',
            }}>
              <span className="section-eyebrow" style={{
                fontSize: '0.82rem',
                fontWeight: 'bold',
                color: 'var(--accent-strong)',
              }}>
                {p.role}
              </span>
              <h3 style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', color: '#fff', margin: '0.25rem 0', lineHeight: 0.95 }}>{p.name}</h3>
              <div className="section-rule" style={{ marginInline: i % 2 === 0 ? 0 : 'auto' }} />
              <p style={{ color: 'var(--text-sub)', fontSize: '1.2rem', lineHeight: '1.6' }}>
                {p.desc}
              </p>
            </div>
            <div className="who-image-wrap profile-poster" style={{
              flex: '1 1 500px',
              position: 'relative',
            }}>
              <SceneArt variant={p.art} badge={p.label} ariaLabel={`Atmospheric portrait for ${p.name}`} />
              <div style={{
                position: 'absolute',
                inset: 'auto 2rem 2rem',
                zIndex: 5,
                display: 'grid',
                gap: '0.5rem',
                justifyItems: i % 2 === 0 ? 'start' : 'end',
                textAlign: i % 2 === 0 ? 'left' : 'right',
              }}>
                <span className="section-eyebrow" style={{ color: 'var(--text-main)' }}>{p.role}</span>
                <strong style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', letterSpacing: '-0.04em' }}>{p.name}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhoWeAre
