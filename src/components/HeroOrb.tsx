import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

interface Point3D {
  x: number
  y: number
  z: number
  phase: number
  tier: 'violet' | 'blue' | 'cyan'
}

interface PulsePacket {
  from: number
  to: number
  progress: number
  speed: number
  color: string
}

export function HeroOrb() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = 0
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const pointer = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
      hovering: false,
    }

    // Generate Fibonacci sphere lattice points
    const nodeCount = 68
    const points: Point3D[] = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    const tiers: Array<'violet' | 'blue' | 'cyan'> = ['violet', 'blue', 'cyan']

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2
      const radiusAtY = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        phase: (i * 0.43) % (Math.PI * 2),
        tier: tiers[i % tiers.length],
      })
    }

    // Precompute nearest-neighbor edges for crisp neural topology
    const edges: Array<[number, number]> = []
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x
        const dy = points[i].y - points[j].y
        const dz = points[i].z - points[j].z
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
        if (dist < 0.62) {
          edges.push([i, j])
        }
      }
    }

    const pulses: PulsePacket[] = Array.from({ length: 12 }, (_, idx) => {
      const edge = edges[(idx * 7) % edges.length] ?? [0, 1]
      return {
        from: edge[0],
        to: edge[1],
        progress: (idx * 0.13) % 1,
        speed: 0.006 + (idx % 4) * 0.002,
        color: idx % 3 === 0 ? '#8B5CF6' : idx % 3 === 1 ? '#4D8DFF' : '#63D9E8',
      }
    })

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      pointer.targetX = Math.max(-1, Math.min(1, nx))
      pointer.targetY = Math.max(-1, Math.min(1, ny))
      pointer.hovering = true
    }

    const onPointerLeave = () => {
      pointer.hovering = false
      pointer.targetX = 0
      pointer.targetY = 0
    }

    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)

    let angleY = 0.4
    let angleX = 0.22

    const colorRgb: Record<'violet' | 'blue' | 'cyan', string> = {
      violet: '139, 92, 246',
      blue: '77, 141, 255',
      cyan: '99, 217, 232',
    }

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001
      ctx.clearRect(0, 0, width, height)

      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06

      if (!shouldReduceMotion) {
        angleY += 0.0032
      }

      const rotY = angleY + pointer.currentX * 0.45
      const rotX = angleX + pointer.currentY * 0.35

      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)

      const cx = width / 2
      const cy = height / 2
      const radius = Math.min(width, height) * 0.33

      // Subtle core halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.35)
      halo.addColorStop(0, 'rgba(139, 92, 246, 0.18)')
      halo.addColorStop(0.45, 'rgba(77, 141, 255, 0.09)')
      halo.addColorStop(1, 'rgba(8, 9, 13, 0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2)
      ctx.fill()

      // Inner geometric core ring
      ctx.save()
      ctx.translate(cx, cy)
      ctx.strokeStyle = 'rgba(99, 217, 232, 0.12)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.42, -0.35 + pointer.currentX * 0.12, 0, Math.PI * 2)
      ctx.stroke()

      ctx.strokeStyle = 'rgba(139, 92, 246, 0.14)'
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.24, radius * 0.48, 0.55 + pointer.currentY * 0.12, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // Project 3D nodes to 2D
      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY
        const z1 = p.z * cosY + p.x * sinY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = z1 * cosX + p.y * sinX

        const perspective = 2.6 / (2.6 - z2)
        const sx = cx + x1 * radius * perspective
        const sy = cy + y2 * radius * perspective
        return {
          sx,
          sy,
          z: z2,
          scale: perspective,
          tier: p.tier,
          phase: p.phase,
        }
      })

      // Draw edges
      ctx.lineWidth = 0.85
      for (const [i, j] of edges) {
        const a = projected[i]
        const b = projected[j]
        const avgZ = (a.z + b.z) * 0.5
        const alpha = Math.max(0.04, Math.min(0.32, (avgZ + 1.15) * 0.14))
        ctx.strokeStyle = `rgba(148, 163, 224, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()
      }

      // Animate data pulses along edges
      if (!shouldReduceMotion) {
        for (const pulse of pulses) {
          pulse.progress += pulse.speed
          if (pulse.progress >= 1) {
            const nextEdge = edges[Math.floor(Math.random() * edges.length)]
            pulse.from = nextEdge[0]
            pulse.to = nextEdge[1]
            pulse.progress = 0
          }
          const a = projected[pulse.from]
          const b = projected[pulse.to]
          const px = a.sx + (b.sx - a.sx) * pulse.progress
          const py = a.sy + (b.sy - a.sy) * pulse.progress
          const depthAlpha = Math.max(0.15, Math.min(0.9, ((a.z + b.z) * 0.5 + 1.1) * 0.45))

          ctx.fillStyle = pulse.color
          ctx.globalAlpha = depthAlpha
          ctx.beginPath()
          ctx.arc(px, py, 2.1, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha = 1
        }
      }

      // Depth-sort and draw nodes
      const sortedIndices = projected
        .map((node, idx) => ({ idx, z: node.z }))
        .sort((a, b) => a.z - b.z)

      for (const { idx } of sortedIndices) {
        const node = projected[idx]
        const pulseFactor = shouldReduceMotion ? 0 : Math.sin(t * 2 + node.phase) * 0.35
        const alpha = Math.max(0.2, Math.min(0.95, (node.z + 1.2) * 0.42))
        const r = Math.max(1.5, (2.2 + pulseFactor) * node.scale)
        const rgb = colorRgb[node.tier]

        if (node.z > 0.2) {
          ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.22).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(node.sx, node.sy, r * 2.6, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(node.sx, node.sy, r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!shouldReduceMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame)
      }
    }

    if (shouldReduceMotion) {
      renderFrame(0)
    } else {
      animationFrameId = window.requestAnimationFrame(renderFrame)
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [shouldReduceMotion])

  return (
    <div
      ref={containerRef}
      className="relative flex aspect-square w-full max-w-[440px] items-center justify-center select-none lg:max-w-[500px]"
      aria-hidden="true"
    >
      {/* Subtle architectural reticle rings */}
      <div className="pointer-events-none absolute inset-6 rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute inset-14 rounded-full border border-dashed border-white/[0.07]" />

      {/* Corner calibration markers */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#A3A6B5]/60">
        <span className="h-1.5 w-1.5 rounded-full bg-[#63D9E8]/70" />
        <span>NEURAL.CORE</span>
      </div>
      <div className="pointer-events-none absolute right-4 bottom-4 font-mono text-[10px] tracking-[0.18em] text-[#A3A6B5]/60">
        <span>HYD // AI·ML</span>
      </div>

      {/* Interactive 3D Neural Canvas */}
      <canvas ref={canvasRef} className="h-full w-full cursor-crosshair" />
    </div>
  )
}
