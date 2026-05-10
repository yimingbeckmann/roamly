import { useEffect, useRef, useState, type CSSProperties } from 'react'

const VIDEO_SRC = '/boomerang.mp4'
const MIDDLE_IMG =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260507_181851_f7a6e930-087d-4ce3-978d-f982e804b7df.png&w=1280&q=85'

type FrameCanvas = HTMLCanvasElement

function Orb({
  style,
  color,
  size,
}: {
  style: CSSProperties
  color: string
  size: number
}) {
  return (
    <div
      className="absolute pointer-events-none z-10"
      style={{
        ...style,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(20px)',
        mixBlendMode: 'screen',
      }}
    />
  )
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const canvas1Ref = useRef<HTMLCanvasElement | null>(null)
  const canvas2Ref = useRef<HTMLCanvasElement | null>(null)
  const canvas3Ref = useRef<HTMLCanvasElement | null>(null)

  const framesRef = useRef<FrameCanvas[]>([])
  const [framesReady, setFramesReady] = useState(false)

  // capture frames forward
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const captured: FrameCanvas[] = []
    let lastT = -1
    let cancelled = false
    let cb: number | null = null

    const capture = () => {
      if (cancelled || video.ended) return
      const vw = video.videoWidth
      const vh = video.videoHeight
      if (vw && vh && video.currentTime !== lastT) {
        lastT = video.currentTime
        const maxW = 960
        const scale = vw > maxW ? maxW / vw : 1
        const cw = Math.round(vw * scale)
        const ch = Math.round(vh * scale)
        const c = document.createElement('canvas')
        c.width = cw
        c.height = ch
        const cx = c.getContext('2d')
        if (cx) {
          cx.drawImage(video, 0, 0, cw, ch)
          captured.push(c)
        }
      }
      schedule()
    }

    type RVFC = (
      cb: (now: number, metadata: unknown) => void
    ) => number
    const vAny = video as HTMLVideoElement & { requestVideoFrameCallback?: RVFC }

    const schedule = () => {
      if (typeof vAny.requestVideoFrameCallback === 'function') {
        cb = vAny.requestVideoFrameCallback(() => capture())
      } else {
        cb = requestAnimationFrame(() => capture())
      }
    }

    const onPlay = () => {
      schedule()
    }
    const onEnded = () => {
      cancelled = true
      framesRef.current = captured
      setFramesReady(true)
    }

    video.addEventListener('play', onPlay)
    video.addEventListener('ended', onEnded)

    video.muted = true
    video.play().catch(() => {})

    return () => {
      cancelled = true
      video.removeEventListener('play', onPlay)
      video.removeEventListener('ended', onEnded)
      if (cb !== null) {
        if (typeof vAny.requestVideoFrameCallback !== 'function') {
          cancelAnimationFrame(cb)
        }
      }
    }
  }, [])

  // playback boomerang loop
  useEffect(() => {
    if (!framesReady) return
    const frames = framesRef.current
    if (frames.length === 0) return

    let idx = 0
    let dir: 1 | -1 = 1
    let last = performance.now()
    const interval = 1000 / 30
    let raf = 0
    let running = true

    const draw = (frame: FrameCanvas, canvas: HTMLCanvasElement, sliceIndex: number, totalSlices: number) => {
      const cw = canvas.clientWidth
      const ch = canvas.clientHeight
      if (canvas.width !== cw) canvas.width = cw
      if (canvas.height !== ch) canvas.height = ch
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // combined display surface
      const totalW = cw * totalSlices
      const totalH = ch
      const fw = frame.width
      const fh = frame.height

      const dispAspect = totalW / totalH
      const frameAspect = fw / fh

      let sx: number, sy: number, sw: number, sh: number
      if (frameAspect > dispAspect) {
        // frame is wider than display — crop sides
        sh = fh
        sw = fh * dispAspect
        sx = (fw - sw) / 2
        sy = 0
      } else {
        sw = fw
        sh = fw / dispAspect
        sx = 0
        sy = (fh - sh) / 2
      }

      const sliceW = sw / totalSlices
      const sliceX = sx + sliceW * sliceIndex

      ctx.drawImage(frame, sliceX, sy, sliceW, sh, 0, 0, cw, ch)
    }

    const renderAll = () => {
      const frame = frames[idx]
      if (!frame) return
      const isSm = window.matchMedia('(max-width: 639px)').matches
      const total = isSm ? 1 : 3
      const c1 = canvas1Ref.current
      const c2 = canvas2Ref.current
      const c3 = canvas3Ref.current
      if (c1) draw(frame, c1, 0, total)
      if (!isSm) {
        if (c2) draw(frame, c2, 1, total)
        if (c3) draw(frame, c3, 2, total)
      }
    }

    const tick = (t: number) => {
      if (!running) return
      if (t - last >= interval) {
        last = t
        renderAll()
        idx += dir
        if (idx >= frames.length - 1) {
          idx = frames.length - 1
          dir = -1
        } else if (idx <= 0) {
          idx = 0
          dir = 1
        }
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    const onResize = () => renderAll()
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [framesReady])

  return (
    <div
      className="w-screen h-screen overflow-hidden flex flex-col"
      style={{
        backgroundColor: '#0E1114',
        backgroundImage:
          'radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* hidden video source */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          opacity: 0,
          left: -9999,
          top: -9999,
        }}
      />

      {/* Navbar */}
      <nav className="flex items-center justify-between px-7 py-7 shrink-0">
        <div
          className="text-white font-semibold text-2xl"
          style={{ letterSpacing: '-0.02em' }}
        >
          Roamly
        </div>
        <div className="flex items-center gap-3">
          <button className="text-white/70 text-sm font-medium px-4 py-2 rounded-full hover:text-white transition-colors duration-200">
            Login
          </button>
          <button
            className="text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              background: '#000',
              border: '1px solid #ffffff',
            }}
          >
            Join the Waitlist
          </button>
        </div>
      </nav>

      {/* Inner card */}
      <div
        className="flex-1 mx-2 mb-2 rounded-[32px] overflow-hidden relative"
        style={{ background: '#030404' }}
      >
        {/* three-panel video */}
        <div className="flex-1 flex gap-2 p-2 lg:p-5 min-h-0 h-full">
          <div className="flex-1 relative overflow-hidden rounded-[22px]">
            <canvas
              ref={canvas1Ref}
              className="absolute inset-0 w-full h-full"
            />
            <Orb
              style={{ top: '14%', left: '16%' }}
              size={100}
              color="rgba(255,255,255,0.70)"
            />
          </div>

          <div className="hidden sm:block flex-1 relative overflow-hidden rounded-[22px]">
            <canvas
              ref={canvas2Ref}
              className="absolute inset-0 w-full h-full"
            />
            <Orb
              style={{ top: '8%', left: '50%', transform: 'translateX(-50%)' }}
              size={72}
              color="rgba(200,215,255,0.55)"
            />
            {/* center pill image */}
            <div
              className="absolute z-20"
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 130,
                height: 225,
                borderRadius: 999,
                overflow: 'hidden',
                boxShadow: '0 0 0 1.5px rgba(255,255,255,0.10)',
              }}
            >
              <img
                src={MIDDLE_IMG}
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
          </div>

          <div className="hidden sm:block flex-1 relative overflow-hidden rounded-[22px]">
            <canvas
              ref={canvas3Ref}
              className="absolute inset-0 w-full h-full"
            />
            <Orb
              style={{ top: '20%', right: '10%' }}
              size={110}
              color="rgba(185,210,235,0.55)"
            />
          </div>
        </div>

        {/* bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          style={{
            height: 260,
            background:
              'linear-gradient(to top, rgba(3,4,4,0.88) 0%, rgba(3,4,4,0.50) 45%, transparent 100%)',
          }}
        />

        {/* hero text + CTA */}
        <div
          className="absolute bottom-0 left-0 right-0 p-6 md:p-8 pb-10 md:pb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-0 z-20 pointer-events-none"
        >
          <div className="flex flex-col gap-5 pointer-events-auto">
            <p className="text-white/70 text-sm leading-relaxed max-w-[280px]">
              An AI travel agent that plans, books, and adapts every trip — so all you have to do is show up.
            </p>
            <button
              className="self-start px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: '#ffffff', color: '#030404' }}
            >
              Join the Waitlist
            </button>
          </div>
          <div className="md:items-end flex flex-col">
            <h1
              className="text-white"
              style={{
                fontSize: 'clamp(52px,10vw,110px)',
                fontWeight: 600,
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                textAlign: 'right',
              }}
            >
              Effortless.
            </h1>
            <span
              className="text-white/60 text-base italic tracking-wide md:self-end"
            >
              So you don&apos;t have to plan.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
