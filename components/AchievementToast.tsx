// components/AchievementToast.tsx
'use client'

import { motion } from 'framer-motion'
import { Achievement } from '@/lib/achievements'
import confetti from 'canvas-confetti'
import { useEffect } from 'react'
import { soundManager } from '@/lib/sound-manager'

interface Props {
  achievement: Achievement
}

export default function AchievementToast({ achievement }: Props) {
  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#DFFF00', '#FFD700', '#FFA500'],
    })
    soundManager.play('finish')
  }, [])

  const rarityColors = {
    common: '#9CA3AF',
    rare: '#3B82F6',
    epic: '#A855F7',
    legendary: '#F59E0B',
  }

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className="bg-[var(--nfs-gray)] border-2 rounded-lg p-4 min-w-[300px] shadow-2xl"
      style={{ borderColor: rarityColors[achievement.rarity] }}
    >
      <div className="flex items-center gap-4">
        <div className="text-5xl">{achievement.icon}</div>
        <div className="flex-1">
          <div className="text-sm text-[var(--nfs-yellow)] font-bold mb-1">
            ACHIEVEMENT UNLOCKED!
          </div>
          <div className="font-bold text-lg">{achievement.name}</div>
          <div className="text-sm text-gray-400">{achievement.description}</div>
        </div>
      </div>
    </motion.div>
  )
}