// components/TimerSelector.tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTypingStore } from '@/lib/store'
import { FaClock } from 'react-icons/fa'

export default function TimerSelector() {
  const { mode, setMode, setDuration, duration } = useTypingStore()
  const [customTime, setCustomTime] = useState(60)
  const [showCustom, setShowCustom] = useState(false)

  const presets = [
    { label: '1 MIN', value: '1min', seconds: 60 },
    { label: '2 MIN', value: '2min', seconds: 120 },
    { label: '3 MIN', value: '3min', seconds: 180 },
  ]

  const handlePresetClick = (preset: typeof presets[0]) => {
    setMode(preset.value as any)
    setShowCustom(false)
  }

  const handleCustomSubmit = () => {
    if (customTime >= 10 && customTime <= 600) {
      setMode('custom')
      setDuration(customTime)
      setShowCustom(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-xl">
        <FaClock className="text-[var(--nfs-yellow)]" />
        <span className="nfs-title">SELECT TIME</span>
      </div>

      <div className="flex flex-wrap gap-3">
        {presets.map((preset) => (
          <motion.button
            key={preset.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePresetClick(preset)}
            className={`
              px-6 py-3 rounded-lg font-bold nfs-title text-lg
              transition-all duration-200
              ${
                mode === preset.value
                  ? 'bg-[var(--nfs-yellow)] text-black'
                  : 'bg-[var(--nfs-gray)] text-white border-2 border-[var(--nfs-light-gray)] hover:border-[var(--nfs-yellow)]'
              }
            `}
          >
            {preset.label}
          </motion.button>
        ))}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCustom(!showCustom)}
          className={`
            px-6 py-3 rounded-lg font-bold nfs-title text-lg
            transition-all duration-200
            ${
              mode === 'custom'
                ? 'bg-[var(--nfs-yellow)] text-black'
                : 'bg-[var(--nfs-gray)] text-white border-2 border-[var(--nfs-light-gray)] hover:border-[var(--nfs-yellow)]'
            }
          `}
        >
          CUSTOM
        </motion.button>
      </div>

      {showCustom && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex gap-3 items-center"
        >
          <input
            type="number"
            min="10"
            max="600"
            value={customTime}
            onChange={(e) => setCustomTime(Number(e.target.value))}
            className="bg-[var(--nfs-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg px-4 py-2 text-white focus:outline-none w-24"
            placeholder="Seconds"
          />
          <span className="text-gray-400">seconds (10-600)</span>
          <button
            onClick={handleCustomSubmit}
            className="nfs-button px-4 py-2 text-sm"
          >
            SET
          </button>
        </motion.div>
      )}
    </div>
  )
}