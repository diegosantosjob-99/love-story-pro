import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Gallery = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Parallax grid effect
    gsap.to(".gallery-item", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      y: (i) => i % 2 === 0 ? -50 : 50,
      ease: "none"
    });
  }, { scope: containerRef });

  const images = [
    { url: "https://picsum.photos/id/1011/800/800", title: "Sunset Walk" },
    { url: "https://picsum.photos/id/1015/800/800", title: "Morning Coffee" },
    { url: "https://picsum.photos/id/1016/800/800", title: "Wild Heart" },
    { url: "https://picsum.photos/id/1018/800/800", title: "Summer Night" },
    { url: "https://picsum.photos/id/1019/800/800", title: "Laughing Out Loud" },
    { url: "https://picsum.photos/id/1021/800/800", title: "Deep Connection" }
  ];

  return (
    <section ref={containerRef} id="gallery" style={{ 
      background: '#0a0a0a', 
      minHeight: '100vh', 
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '10vh 5vw',
      overflow: 'hidden'
    }}>
      <h2 style={{ 
        color: 'var(--accent-color)', 
        fontSize: '0.9rem', 
        letterSpacing: '0.6em', 
        textAlign: 'center',
        marginBottom: '8vh',
        textTransform: 'uppercase',
        fontWeight: 'bold'
      }}>
        Memories in Motion
      </h2>
      <div className="gallery-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        width: '100%'
      }}>
        {images.map((img, i) => (
          <div key={i} className="gallery-item" style={{ 
            aspectRatio: '1/1', 
            overflow: 'hidden', 
            position: 'relative'
          }}>
            <img 
              src={img.url} 
              alt={img.title} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                transition: 'transform 0.8s var(--ease-expo)'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            />
            <div className="gallery-overlay" style={{ 
              position: 'absolute', 
              inset: 0, 
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '2rem',
              opacity: 0,
              transition: 'opacity 0.4s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
            >
              <span style={{ color: '#fff', fontSize: '1rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{img.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
