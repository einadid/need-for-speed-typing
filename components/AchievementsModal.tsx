// components/AchievementsModal.tsx
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes } from 'react-icons/fa'
import { ACHIEVEMENTS, Achievement } from '@/lib/achievements'
import confetti from 'canvas-confetti'

interface Props {
  isOpen: boolean
  onClose: () => void
  unlockedAchievements: string[]
}

export default function AchievementsModal({ isOpen, onClose, unlockedAchievements }: Props) {
  const rarityColors = {
    common: '#9CA3AF',
    rare: '#3B82F6',
    epic: '#A855F7',
    legendary: '#F59E0B',
  }

  const celebrateUnlock = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#DFFF00', '#FFD700', '#FFA500'],
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[var(--nfs-dark-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden"
            >
              {/* Header */}
              <div className="bg-[var(--nfs-gray)] border-b-2 border-[var(--nfs-yellow)] p-6 flex justify-between items-center">
                <h2 className="nfs-title text-3xl text-[var(--nfs-yellow)]">
                  ACHIEVEMENTS
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaTimes size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(80vh-100px)]">
                {/* Stats */}
                <div className="mb-6 text-center">
                  <div className="text-4xl font-bold text-[var(--nfs-yellow)] nfs-title">
                    {unlockedAchievements.length} / {ACHIEVEMENTS.length}
                  </div>
                  <div className="text-gray-400">Achievements Unlocked</div>
                </div>

                {/* Categories */}
                {(['speed', 'accuracy', 'consistency', 'special'] as const).map((category) => {
                  const categoryAchievements = ACHIEVEMENTS.filter(
                    (a) => a.category === category
                  )

                  return (
                    <div key={category} className="mb-8">
                      <h3 className="nfs-title text-xl text-[var(--nfs-yellow)] mb-4 uppercase">
                        {category}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {categoryAchievements.map((achievement) => {
                          const isUnlocked = unlockedAchievements.includes(achievement.id)

                          return (
                            <motion.div
                              key={achievement.id}
                              whileHover={{ scale: 1.05 }}
                              className={`
                                relative p-4 rounded-lg text-center transition-all
                                ${isUnlocked
                                  ? 'bg-[var(--nfs-gray)] border-2 cursor-pointer'
                                  : 'bg-[var(--nfs-dark-gray)] opacity-50 border-2 border-gray-800'
                                }
                              `}
                              style={{
                                borderColor: isUnlocked
                                  ? rarityColors[achievement.rarity]
                                  : undefined,
                              }}
                            >
                              {/* Icon */}
                              <div className="text-5xl mb-2">{achievement.icon}</div>

                              {/* Name */}
                              <div className="font-bold mb-1">{achievement.name}</div>

                              {/* Description */}
                              <div className="text-sm text-gray-400 mb-2">
                                {achievement.description}
                              </div>

                              {/* Rarity Badge */}
                              <div
                                className="inline-block px-2 py-1 rounded text-xs font-bold uppercase"
                                style={{
                                  backgroundColor: rarityColors[achievement.rarity],
                                  color: achievement.rarity === 'common' ? '#000' : '#fff',
                                }}
                              >
                                {achievement.rarity}
                              </div>

                              {/* Lock Icon */}
                              {!isUnlocked && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="text-6xl opacity-30">🔒</div>
                                </div>
                              )}
                            </motion.div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}