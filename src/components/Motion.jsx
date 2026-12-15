import { useEffect, useRef, useState } from 'react'
import { RotateCcw, Play, Pause } from 'lucide-react'

export function Motion({ en }) {
  const view = useRef(null),
    meter = useRef(null),
    api = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const c = view.current
    if (!window.matchMedia) return
    let arm,
      alive = true,
      frame,
      manual = null,
      previous = -1
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const progress = () =>
      manual ?? (motion.matches ? 0 : Math.min(1, window.scrollY / Math.max(310, innerHeight * 0.57)))
    function update() {
      const p = progress()
      if (p === previous) return
      previous = p
      meter.current.style.setProperty('--progress', p)
      meter.current.dataset.value = String(Math.round(p * 100)).padStart(3, '0')
      arm?.draw()
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      setPlaying(false)
    }
    const scroll = () => {
      if (manual !== null) {
        stop()
        manual = null
      }
      update()
    }
    const play = () => {
      const start = performance.now() - (manual !== null && manual < 1 ? manual * 3800 : 0)
      setPlaying(true)
      const tick = (now) => {
        manual = Math.min(1, (now - start) / 3800)
        update()
        if (manual < 1) frame = requestAnimationFrame(tick)
        else stop()
      }
      frame = requestAnimationFrame(tick)
    }
    api.current = { play, stop }
    update()
    if (
      window.WebGL2RenderingContext &&
      c.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true })
    ) {
      import('./armScene.js')
        .then(({ mountArm }) => {
          if (alive) {
            arm = mountArm(c, progress)
            c.classList.add('ready')
          }
        })
        .catch(() => {
          if (alive) c.parentElement.classList.add('still')
        })
    } else c.parentElement.classList.add('still')
    window.addEventListener('scroll', scroll, { passive: true })
    motion.addEventListener('change', scroll)
    return () => {
      alive = false
      cancelAnimationFrame(frame)
      arm?.dispose()
      window.removeEventListener('scroll', scroll)
      motion.removeEventListener('change', scroll)
    }
  }, [])
  return (
    <div className="mechanism">
      <canvas
        ref={view}
        aria-label={en ? 'Illustrative robot arm picking up a cube' : '机械臂拾取方块的运动学示意'}
      />
      <div className="arm-bar">
        <button
          onClick={() => (playing ? api.current.stop() : api.current.play())}
          aria-label={playing ? (en ? 'Pause' : '暂停') : en ? 'Play motion' : '播放动作'}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <span>{en ? 'Pick & lift' : '拾取与抬升'}</span>
        <div ref={meter} className="travel">
          <i />
        </div>
      </div>
    </div>
  )
}

export function Cloud({ en }) {
  const ref = useRef(null),
    angle = useRef(0),
    draw = useRef(null)
  useEffect(() => {
    if (!window.CanvasRenderingContext2D) return
    let alive = true,
      frame
    const c = ref.current,
      ctx = c.getContext('2d')
    fetch('/assets/room.bin')
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        if (!alive) return
        const v = new Int16Array(buf)
        draw.current = () => {
          cancelAnimationFrame(frame)
          frame = requestAnimationFrame(() => {
            const a = Math.cos(angle.current),
              b = Math.sin(angle.current)
            ctx.clearRect(0, 0, 960, 600)
            for (let j = 0; j < v.length; j += 3) {
              const x = v[j],
                y = v[j + 1],
                z = v[j + 2],
                depth = x * b + z * a
              ctx.fillStyle = depth > 50 ? '#377ad9' : depth > -60 ? '#78d6ff' : '#ebfaff'
              ctx.fillRect(480 + x * a - z * b, 290 + y - depth * 0.14, 2.7, 2.7)
            }
          })
        }
        draw.current()
      })
    return () => {
      alive = false
      cancelAnimationFrame(frame)
    }
  }, [])
  const rotate = (by) => {
    angle.current += by
    draw.current?.()
  }
  return (
    <div className="cloud">
      <canvas
        width="960"
        height="600"
        ref={ref}
        tabIndex={0}
        aria-label={en ? 'Room point cloud. Drag or use arrow keys' : '室内点云，可拖动或使用方向键'}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) rotate(e.movementX * 0.01)
        }}
        onKeyDown={(e) => {
          if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault()
            rotate(e.key === 'ArrowLeft' ? -0.1 : 0.1)
          }
        }}
      />
      <button onClick={() => rotate(-angle.current)} aria-label={en ? 'Reset view' : '重置视角'}>
        <RotateCcw size={16} />
      </button>
      <small>{en ? 'Drag to rotate  /  DA3 point cloud' : '拖动旋转  /  DA3 点云'}</small>
    </div>
  )
}
