// app/stats/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { FaTrophy, FaFire, FaChartLine, FaDownload } from 'react-icons/fa'
import { toPng } from 'html-to-image'
import toast from 'react-hot-toast'
import Link from 'next/link'
import StatsCharts from '@/components/StatsCharts'
import AnimatedBackground from '@/components/AnimatedBackground'

export default function StatsPage() {
  const { data: session } = useSession()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [session])

  const fetchStats = async () => {
    try {
      const guestId = localStorage.getItem('guestId') || generateGuestId()
      const url = session
        ? '/api/stats'
        : `/api/stats?guestId=${guestId}`

      const res = await fetch(url)
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
      toast.error('Failed to load stats')
    } finally {
      setLoading(false)
    }
  }

  const generateGuestId = () => {
    const id = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem('guestId', id)
    return id
  }

  const exportStats = async () => {
    const element = document.getElementById('stats-card')
    if (!element) return

    try {
      const dataUrl = await toPng(element, { quality: 0.95 })
      const link = document.createElement('a')
      link.download = 'typing-stats.png'
      link.href = dataUrl
      link.click()
      toast.success('Stats exported!')
    } catch (error) {
      toast.error('Failed to export stats')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-4xl nfs-title text-[var(--nfs-yellow)]">
          LOADING...
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Link href="/">
            <button className="nfs-button">← BACK TO RACE</button>
          </Link>
          <h1 className="nfs-title text-4xl text-[var(--nfs-yellow)]">
            YOUR STATS
          </h1>
          <button onClick={exportStats} className="nfs-button flex items-center gap-2">
            <FaDownload /> EXPORT
          </button>
        </div>

        {/* Stats Card */}
        <div id="stats-card" className="bg-[var(--nfs-dark-gray)] p-8 rounded-lg max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Best WPM */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="stats-card"
            >
              <FaTrophy className="text-4xl text-[var(--nfs-yellow)] mb-2" />
              <div className="text-5xl font-bold text-[var(--nfs-yellow)] nfs-title">
                {stats?.stats?.bestWpm?.toFixed(0) || 0}
              </div>
              <div className="text-gray-400 mt-2">BEST WPM</div>
            </motion.div>

            {/* Average WPM */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="stats-card"
            >
              <FaChartLine className="text-4xl text-[var(--nfs-yellow)] mb-2" />
              <div className="text-5xl font-bold text-[var(--nfs-yellow)] nfs-title">
                {stats?.stats?.averageWpm?.toFixed(0) || 0}
              </div>
              <div className="text-gray-400 mt-2">AVERAGE WPM</div>
            </motion.div>

            {/* Total Races */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="stats-card"
            >
              <div className="text-4xl mb-2">🏁</div>
              <div className="text-5xl font-bold text-[var(--nfs-yellow)] nfs-title">
                {stats?.stats?.totalRaces || 0}
              </div>
              <div className="text-gray-400 mt-2">TOTAL RACES</div>
            </motion.div>

            {/* Current Streak */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="stats-card"
            >
              <FaFire className="text-4xl text-orange-500 mb-2" />
              <div className="text-5xl font-bold text-[var(--nfs-yellow)] nfs-title">
                {stats?.stats?.currentStreak || 0}
              </div>
              <div className="text-gray-400 mt-2">DAY STREAK</div>
            </motion.div>
          </div>

          {/* Recent Races */}
          <div className="mt-8">
            <h2 className="nfs-title text-2xl mb-4">RECENT RACES</h2>
            <div className="space-y-3">
{stats?.recentRaces?.map((race: any, index: number) => (
  <motion.div
    key={race.id}
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.05 }}
    className="bg-[var(--nfs-gray)] border border-[var(--nfs-light-gray)] rounded-lg p-4 flex justify-between items-center hover:border-[var(--nfs-yellow)] transition-colors"
  >
    <div>
      <div className="text-xl font-bold text-[var(--nfs-yellow)]">
        {race.wpm.toFixed(0)} WPM
      </div>
      <div className="text-sm text-gray-400">
        {race.accuracy.toFixed(0)}% accuracy • {race.mode} • {race.difficulty}
      </div>
    </div>
    <div className="text-sm text-gray-500">
      {new Date(race.createdAt).toLocaleDateString()}
    </div>
  </motion.div>
))}
{stats?.recentRaces && stats.recentRaces.length > 0 && (
  <StatsCharts races={stats.recentRaces} />
)}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}