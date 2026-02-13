// components/DifficultySelector.tsx
'use client'

import { motion } from 'framer-motion'
import { useTypingStore } from '@/lib/store'
import { FaFire } from 'react-icons/fa'

export default function DifficultySelector() {
  const { difficulty, setDifficulty } = useTypingStore()

  const difficulties = [
    { value: 'easy', label: 'EASY', color: '#4ade80', icon: '🐌' },
    { value: 'medium', label: 'MEDIUM', color: '#facc15', icon: '🚗' },
    { value: 'hard', label: 'HARD', color: '#f87171', icon: '🏎️' },
    { value: 'programming', label: 'CODE', color: '#a78bfa', icon: '💻' },
    { value: 'quotes', label: 'QUOTES', color: '#38bdf8', icon: '📝' },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-xl">
        <FaFire className="text-[var(--nfs-yellow)]" />
        <span className="nfs-title">SELECT DIFFICULTY</span>
      </div>

      <div className="flex flex-wrap gap-3">
        {difficulties.map((diff) => (
          <motion.button
            key={diff.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setDifficulty(diff.value as any)}
            className={`
              px-6 py-3 rounded-lg font-bold nfs-title text-lg
              transition-all duration-200 flex items-center gap-2
              ${
                difficulty === diff.value
                  ? 'bg-[var(--nfs-yellow)] text-black'
                  : 'bg-[var(--nfs-gray)] text-white border-2 border-[var(--nfs-light-gray)] hover:border-[var(--nfs-yellow)]'
              }
            `}
          >
            <span>{diff.icon}</span>
            <span>{diff.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}