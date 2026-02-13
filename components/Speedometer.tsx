// components/Speedometer.tsx
'use client'

import { motion } from 'framer-motion'
import { useTypingStore } from '@/lib/store'

export default function Speedometer() {
  const { currentWpm } = useTypingStore()
  
  // Calculate needle rotation (-90 to 90 degrees)
  // Max WPM considered: 200
  const rotation = Math.min((currentWpm / 200) * 180 - 90, 90)

  return (
    <div className="relative w-64 h-32">
      {/* Speedometer Arc */}
      <svg className="w-full h-full" viewBox="0 0 200 100">
        {/* Background arc */}
        <path
          d="M 20 90 A 80 80 0 0 1 180 90"
          fill="none"
          stroke="var(--nfs-light-gray)"
          strokeWidth="8"
        />
        
        {/* Active arc */}
        <motion.path
          d="M 20 90 A 80 80 0 0 1 180 90"
          fill="none"
          stroke="var(--nfs-yellow)"
          strokeWidth="8"
          strokeDasharray="251.2"
          initial={{ strokeDashoffset: 251.2 }}
          animate={{ strokeDashoffset: 251.2 - (currentWpm / 200) * 251.2 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Needle */}
        <motion.line
          x1="100"
          y1="90"
          x2="100"
          y2="30"
          stroke="var(--nfs-yellow)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ rotate: -90 }}
          animate={{ rotate: rotation }}
          transition={{ duration: 0.3 }}
          style={{ transformOrigin: '100px 90px' }}
          className="drop-shadow-[0_0_10px_rgba(223,255,0,0.8)]"
        />
        
        {/* Center dot */}
        <circle cx="100" cy="90" r="5" fill="var(--nfs-yellow)" />
      </svg>

      {/* WPM Display */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-4xl font-bold text-[var(--nfs-yellow)] nfs-title">
          {currentWpm}
        </div>
        <div className="text-sm text-gray-400">WPM</div>
      </div>

      {/* Speed markers */}
      <div className="absolute top-0 left-0 w-full h-full">
        {[0, 50, 100, 150, 200].map((speed, index) => (
          <div
            key={speed}
            className="absolute text-xs text-gray-500"
            style={{
              left: `${10 + index * 20}%`,
              top: '85%',
            }}
          >
            {speed}
          </div>
        ))}
      </div>
    </div>
  )
}