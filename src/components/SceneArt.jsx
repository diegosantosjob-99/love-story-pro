import React, { useId } from 'react'

const palettes = {
  midnight: {
    background: 'linear-gradient(135deg, #11162b 0%, #18203d 52%, #30255c 100%)',
    accent: '#ffcb6b',
    secondary: '#90d2ff',
    tertiary: '#ff8db4',
    badge: 'Neon dusk',
  },
  bloom: {
    background: 'linear-gradient(135deg, #17213f 0%, #263264 48%, #4f2f60 100%)',
    accent: '#ffc67a',
    secondary: '#ffd3e5',
    tertiary: '#6ce6d8',
    badge: 'Names in bloom',
  },
  ember: {
    background: 'linear-gradient(135deg, #231621 0%, #4d2731 48%, #784639 100%)',
    accent: '#ffb36b',
    secondary: '#ffdb9e',
    tertiary: '#ffc3c1',
    badge: 'Warmth and patience',
  },
  ocean: {
    background: 'linear-gradient(135deg, #122030 0%, #1a3851 48%, #315b67 100%)',
    accent: '#8de8ff',
    secondary: '#c8f8ff',
    tertiary: '#ffd79e',
    badge: 'Calm and wonder',
  },
  spark: {
    background: 'linear-gradient(135deg, #181428 0%, #39255b 46%, #a54a53 100%)',
    accent: '#ffd56f',
    secondary: '#ff99b1',
    tertiary: '#8bcaff',
    badge: 'First spark',
  },
  orbit: {
    background: 'linear-gradient(135deg, #151b33 0%, #28416f 50%, #704d7d 100%)',
    accent: '#ffd991',
    secondary: '#8be6ff',
    tertiary: '#ffb3d1',
    badge: 'Shared momentum',
  },
  evergreen: {
    background: 'linear-gradient(135deg, #122022 0%, #214046 50%, #5d6a4b 100%)',
    accent: '#ffe09f',
    secondary: '#88e0c1',
    tertiary: '#f6b57a',
    badge: 'Origin story',
  },
  confetti: {
    background: 'linear-gradient(135deg, #15182c 0%, #2f2556 46%, #58304d 100%)',
    accent: '#ffcf7a',
    secondary: '#92dfff',
    tertiary: '#ff9ac1',
    badge: 'Keepsake frame',
  },
}

function SceneArt({ ariaLabel, badge, variant = 'midnight' }) {
  const id = useId()
  const palette = palettes[variant] ?? palettes.midnight

  return (
    <div
      className="scene-art"
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      style={{ background: palette.background }}
    >
      <div className="scene-art__grid" />
      <div
        style={{
          position: 'absolute',
          inset: '-18%',
          zIndex: 0,
          background: `
            radial-gradient(circle at 18% 18%, ${palette.accent}44 0, transparent 26%),
            radial-gradient(circle at 82% 22%, ${palette.secondary}4f 0, transparent 24%),
            radial-gradient(circle at 58% 78%, ${palette.tertiary}3f 0, transparent 30%)
          `,
          filter: 'blur(14px)',
        }}
      />
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-stroke`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.secondary} />
            <stop offset="100%" stopColor={palette.accent} />
          </linearGradient>
          <linearGradient id={`${id}-wave`} x1="10%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.72" />
            <stop offset="100%" stopColor={palette.tertiary} stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <circle cx="128" cy="150" r="92" fill={palette.accent} opacity="0.22" />
        <circle cx="458" cy="152" r="126" fill={palette.secondary} opacity="0.14" />
        <circle cx="420" cy="430" r="156" fill={palette.tertiary} opacity="0.16" />

        <path
          d="M0 422C96 360 188 512 304 454C388 412 448 312 600 376V600H0Z"
          fill={`url(#${id}-wave)`}
        />
        <path
          d="M64 172C160 120 248 118 320 182C392 246 470 246 536 188"
          fill="none"
          stroke={`url(#${id}-stroke)`}
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M100 330C186 278 272 296 350 352C404 392 470 406 536 368"
          fill="none"
          stroke={palette.secondary}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.52"
        />
        <path
          d="M118 470C166 430 254 424 314 460C390 506 470 494 520 442"
          fill="none"
          stroke={palette.accent}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.72"
        />

        <g fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5">
          <rect x="76" y="74" width="448" height="448" rx="34" />
          <rect x="114" y="114" width="372" height="372" rx="28" />
        </g>
      </svg>
      <div className="scene-art__sheen" />
      <span className="scene-art__badge">{badge ?? palette.badge}</span>
    </div>
  )
}

export default SceneArt
