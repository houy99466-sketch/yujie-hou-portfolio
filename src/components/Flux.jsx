import { useEffect, useRef } from 'react'

// Parametric illustration, not experimental data. Render the field once,
// then rotate the cached layer with scroll rather than retracing every frame.
function drawField(ctx) {
  ctx.scale(2, 2)
  ctx.translate(380, 300)
  ctx.globalCompositeOperation = 'lighter'
  let seed = 47
  function rand() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  function point(u, v, r) {
    const radius = 225 + r * Math.cos(v)
    const x = radius * Math.cos(u)
    const y = radius * Math.sin(u) * .56 + r * Math.sin(v) * .83
    return [x * .91 + y * .414, y * .91 - x * .414]
  }
  for (let n = 0; n < 215; n++) {
    const phase = rand() * Math.PI * 2
    const radius = 41 + rand() * 40
    ctx.beginPath()
    for (let i = 0; i <= 1000; i++) {
      const u = i * Math.PI / 500
      const v = phase + u * 2 + .38 * Math.sin(2*u)
      ctx.lineTo(...point(u, v, radius))
    }
    ctx.lineWidth = n % 12 ? .65 : 1.4
    ctx.strokeStyle = n % 5 ? 'rgba(26,109,255,.21)' : 'rgba(69,212,255,.42)'
    ctx.stroke()
  }
  for (let i = 0; i < 108; i++) {
    ctx.beginPath()
    for (let j = 0; j <= 96; j++)
      ctx.lineTo(...point(i * Math.PI / 54, j * Math.PI / 48, 88))
    ctx.strokeStyle = i % 9 ? '#4184fc42' : '#a2efff96'
    ctx.lineWidth = .8
    ctx.stroke()
  }
  for (let i = 0; i < 26500; i++) {
    const u = rand() * Math.PI * 2
    const v = rand() * Math.PI * 2
    const [x, y] = point(u, v, 62 + (rand() - .5) * (i % 5 ? 44 : 140))
    const size = rand() ** 6 * 1.7 + .45
    ctx.fillStyle = i % 4 ? '#388aff88' : '#b7faffcc'
    ctx.fillRect(x,y,size,size)
  }
}

export function Flux() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.CanvasRenderingContext2D) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (!canvas.dataset.ready) {
      drawField(ctx)
      canvas.dataset.ready = '1'
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const rotate = () => {
      canvas.style.transform = motion.matches ? '' :
        'rotate(' + Math.min(window.scrollY / 16, 50) + 'deg)'
    }
    rotate()
    window.addEventListener('scroll', rotate, { passive: true })
    motion.addEventListener('change', rotate)
    return () => {
      window.removeEventListener('scroll', rotate)
      motion.removeEventListener('change', rotate)
    }
  }, [])
  return <div className="flux" aria-hidden="true">
    <svg viewBox="0 0 760 600" fill="none" stroke="currentColor">
      <circle cx="380" cy="300" r="265" strokeDasharray="1 7" />
      <path d="M50 300H710M380 18V582" strokeDasharray="3 7"/>
      <ellipse cx="380" cy="300" rx="376" ry="125" transform="rotate(-24 380 300)" />
      <path d="M69 80h14m-7-7v14m594 426h14m-7-7v14M369 300h22m-11-11v22"/>
    </svg>
    <canvas width="1520" height="1200" ref={ref}/>
    <span>FIG. 01 &nbsp; / &nbsp; TOKAMAK</span>
  </div>
}
