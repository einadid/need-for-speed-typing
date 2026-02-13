// components/AnimatedBackground.tsx
'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const lines: Array<{ x: number; y: number; speed: number; opacity: number }> = []

    // Create racing lines
    for (let i = 0; i < 5; i++) {
      lines.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: 2 + Math.random() * 3,
        opacity: 0.1 + Math.random() * 0.3,
      })
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      lines.forEach((line) => {
        ctx.strokeStyle = `rgba(223, 255, 0, ${line.opacity})`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(line.x, line.y)
        ctx.lineTo(line.x - 100, line.y)
        ctx.stroke()

        line.x -= line.speed

        if (line.x < -100) {
          line.x = canvas.width + 100
          line.y = Math.random() * canvas.height
        }
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      <div className="grid-background" />
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full -z-10 opacity-20"
      />
    </>
  )
}