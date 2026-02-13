// lib/achievements.ts

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  category: 'speed' | 'accuracy' | 'consistency' | 'special'
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  requirement: {
    type: 'wpm' | 'accuracy' | 'races' | 'streak' | 'custom'
    value: number
    condition?: string
  }
}

export const ACHIEVEMENTS: Achievement[] = [
  // Speed Achievements
  {
    id: 'speed_rookie',
    name: 'Speed Rookie',
    description: 'Reach 40 WPM',
    icon: '🏁',
    category: 'speed',
    rarity: 'common',
    requirement: { type: 'wpm', value: 40 }
  },
  {
    id: 'speed_racer',
    name: 'Speed Racer',
    description: 'Reach 60 WPM',
    icon: '🏎️',
    category: 'speed',
    rarity: 'rare',
    requirement: { type: 'wpm', value: 60 }
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Reach 80 WPM',
    icon: '⚡',
    category: 'speed',
    rarity: 'epic',
    requirement: { type: 'wpm', value: 80 }
  },
  {
    id: 'speed_god',
    name: 'Speed God',
    description: 'Reach 100+ WPM',
    icon: '👑',
    category: 'speed',
    rarity: 'legendary',
    requirement: { type: 'wpm', value: 100 }
  },

  // Accuracy Achievements
  {
    id: 'accurate_beginner',
    name: 'Accurate Beginner',
    description: '90% accuracy in a race',
    icon: '🎯',
    category: 'accuracy',
    rarity: 'common',
    requirement: { type: 'accuracy', value: 90 }
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: '95% accuracy in a race',
    icon: '💎',
    category: 'accuracy',
    rarity: 'rare',
    requirement: { type: 'accuracy', value: 95 }
  },
  {
    id: 'flawless',
    name: 'Flawless Victory',
    description: '100% accuracy in a race',
    icon: '🌟',
    category: 'accuracy',
    rarity: 'legendary',
    requirement: { type: 'accuracy', value: 100 }
  },

  // Consistency Achievements
  {
    id: 'dedicated',
    name: 'Dedicated Racer',
    description: 'Complete 10 races',
    icon: '🔥',
    category: 'consistency',
    rarity: 'common',
    requirement: { type: 'races', value: 10 }
  },
  {
    id: 'veteran',
    name: 'Veteran',
    description: 'Complete 50 races',
    icon: '🏆',
    category: 'consistency',
    rarity: 'rare',
    requirement: { type: 'races', value: 50 }
  },
  {
    id: 'legend',
    name: 'Legend',
    description: 'Complete 100 races',
    icon: '👑',
    category: 'consistency',
    rarity: 'epic',
    requirement: { type: 'races', value: 100 }
  },
  {
    id: 'streak_3',
    name: 'Hot Streak',
    description: '3 day streak',
    icon: '🔥',
    category: 'consistency',
    rarity: 'common',
    requirement: { type: 'streak', value: 3 }
  },
  {
    id: 'streak_7',
    name: 'Weekly Warrior',
    description: '7 day streak',
    icon: '⭐',
    category: 'consistency',
    rarity: 'rare',
    requirement: { type: 'streak', value: 7 }
  },
  {
    id: 'streak_30',
    name: 'Monthly Master',
    description: '30 day streak',
    icon: '🌙',
    category: 'consistency',
    rarity: 'legendary',
    requirement: { type: 'streak', value: 30 }
  },

  // Special Achievements
  {
    id: 'night_owl',
    name: 'Night Owl',
    description: 'Complete a race after midnight',
    icon: '🦉',
    category: 'special',
    rarity: 'rare',
    requirement: { type: 'custom', value: 1, condition: 'nightRace' }
  },
  {
    id: 'early_bird',
    name: 'Early Bird',
    description: 'Complete a race before 6 AM',
    icon: '🌅',
    category: 'special',
    rarity: 'rare',
    requirement: { type: 'custom', value: 1, condition: 'earlyRace' }
  },
  {
    id: 'marathon',
    name: 'Marathon Runner',
    description: 'Complete a 3-minute race',
    icon: '🏃',
    category: 'special',
    rarity: 'common',
    requirement: { type: 'custom', value: 1, condition: '3minRace' }
  },
  {
    id: 'programmer',
    name: 'Code Master',
    description: 'Complete programming mode race',
    icon: '💻',
    category: 'special',
    rarity: 'rare',
    requirement: { type: 'custom', value: 1, condition: 'programmingMode' }
  },
]

export function checkAchievements(stats: {
  wpm: number
  accuracy: number
  totalRaces: number
  currentStreak: number
  mode?: string
  difficulty?: string
}): Achievement[] {
  const unlocked: Achievement[] = []

  ACHIEVEMENTS.forEach(achievement => {
    let isUnlocked = false

    switch (achievement.requirement.type) {
      case 'wpm':
        isUnlocked = stats.wpm >= achievement.requirement.value
        break
      case 'accuracy':
        isUnlocked = stats.accuracy >= achievement.requirement.value
        break
      case 'races':
        isUnlocked = stats.totalRaces >= achievement.requirement.value
        break
      case 'streak':
        isUnlocked = stats.currentStreak >= achievement.requirement.value
        break
      case 'custom':
        if (achievement.requirement.condition === 'nightRace') {
          const hour = new Date().getHours()
          isUnlocked = hour >= 0 && hour < 6
        } else if (achievement.requirement.condition === 'earlyRace') {
          const hour = new Date().getHours()
          isUnlocked = hour >= 4 && hour < 8
        } else if (achievement.requirement.condition === '3minRace') {
          isUnlocked = stats.mode === '3min'
        } else if (achievement.requirement.condition === 'programmingMode') {
          isUnlocked = stats.difficulty === 'programming'
        }
        break
    }

    if (isUnlocked) {
      unlocked.push(achievement)
    }
  })

  return unlocked
}