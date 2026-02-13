// app/multiplayer/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { pusherClient } from '@/lib/pusher'
import { FaCopy, FaPlay, FaUsers } from 'react-icons/fa'
import toast from 'react-hot-toast'
import Link from 'next/link'
import AnimatedBackground from '@/components/AnimatedBackground'

export default function MultiplayerPage() {
  const { data: session } = useSession()
  const [roomId, setRoomId] = useState('')
  const [room, setRoom] = useState<any>(null)
  const [players, setPlayers] = useState<any[]>([])
  const [playerId] = useState(() => session?.user?.id || `guest_${Date.now()}`)

  const createRoom = async () => {
    try {
      const res = await fetch('/api/multiplayer/room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerId,
          playerName: session?.user?.name || 'Guest',
        }),
      })

      const data = await res.json()
      setRoom(data.room)
      setRoomId(data.room.id)
      subscribeToRoom(data.room.id)

      toast.success('Room created!')
    } catch (error) {
      toast.error('Failed to create room')
    }
  }

  const joinRoom = async (id: string) => {
    try {
      const res = await fetch('/api/multiplayer/room', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: id,
          playerId,
          playerName: session?.user?.name || 'Guest',
        }),
      })

      const data = await res.json()
      setRoom(data.room)
      subscribeToRoom(id)

      toast.success('Joined room!')
    } catch (error) {
      toast.error('Failed to join room')
    }
  }

  const subscribeToRoom = (id: string) => {
    const channel = pusherClient.subscribe(`room-${id}`)

    channel.bind('player-joined', (data: any) => {
      setPlayers(data.players)
      toast.success(`${data.playerName} joined!`)
    })

    channel.bind('player-ready', (data: any) => {
      setPlayers((prev) =>
        prev.map((p) =>
          p.id === data.playerId ? { ...p, ready: true } : p
        )
      )
    })

    channel.bind('race-started', () => {
      toast.success('Race starting!')
      // Navigate to race
    })
  }

  const copyRoomLink = () => {
    const link = `${window.location.origin}/multiplayer?room=${roomId}`
    navigator.clipboard.writeText(link)
    toast.success('Room link copied!')
  }

  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <Link href="/">
            <button className="nfs-button">← BACK</button>
          </Link>
          <h1 className="nfs-title text-4xl md:text-6xl text-[var(--nfs-yellow)] text-glow">
            MULTIPLAYER RACE
          </h1>
          <div className="w-24"></div>
        </div>

        {!room ? (
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Create Room */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--nfs-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg p-8 text-center"
            >
              <FaUsers className="text-6xl text-[var(--nfs-yellow)] mx-auto mb-4" />
              <h2 className="nfs-title text-2xl mb-4">CREATE A ROOM</h2>
              <p className="text-gray-400 mb-6">
                Start a new race and invite your friends
              </p>
              <button onClick={createRoom} className="nfs-button text-xl px-8 py-4">
                CREATE ROOM
              </button>
            </motion.div>

            {/* Join Room */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[var(--nfs-gray)] border-2 border-[var(--nfs-light-gray)] rounded-lg p-8"
            >
              <h2 className="nfs-title text-2xl mb-4 text-center">JOIN A ROOM</h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter room code..."
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  className="flex-1 bg-[var(--nfs-dark-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg px-4 py-3 text-white focus:outline-none"
                />
                <button
                  onClick={() => joinRoom(roomId)}
                  disabled={!roomId}
                  className="nfs-button px-8 disabled:opacity-50"
                >
                  JOIN
                </button>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {/* Room Info */}
            <div className="bg-[var(--nfs-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg p-6 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm text-gray-400 mb-1">ROOM CODE</div>
                  <div className="nfs-title text-3xl text-[var(--nfs-yellow)]">
                    {room.id}
                  </div>
                </div>
                <button
                  onClick={copyRoomLink}
                  className="nfs-button flex items-center gap-2"
                >
                  <FaCopy /> COPY LINK
                </button>
              </div>
            </div>

            {/* Players */}
            <div className="bg-[var(--nfs-gray)] rounded-lg p-6 mb-6">
              <h3 className="nfs-title text-2xl mb-4">
                PLAYERS ({room.players?.length || 0}/5)
              </h3>
              <div className="space-y-3">
                {room.players?.map((player: any, index: number) => (
                  <div
                    key={player.id}
                    className="bg-[var(--nfs-dark-gray)] rounded-lg p-4 flex justify-between items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--nfs-yellow)] flex items-center justify-center text-black font-bold">
                        {index + 1}
                      </div>
                      <span className="font-bold">{player.name}</span>
                    </div>
                    {player.ready && (
                      <span className="text-green-500 font-bold">✓ READY</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Start Button */}
            <div className="text-center">
              <button className="nfs-button text-2xl px-12 py-4 flex items-center gap-3 mx-auto">
                <FaPlay /> START RACE
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}