// components/AuthButton.tsx
'use client'

import { signIn, signOut, useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { FaGoogle, FaUser, FaSignOutAlt, FaChartBar, FaTrophy } from 'react-icons/fa'
import { useState } from 'react'
import Link from 'next/link'

export default function AuthButton() {
  const { data: session, status } = useSession()
  const [showMenu, setShowMenu] = useState(false)

  if (status === 'loading') {
    return (
      <div className="px-4 py-2 bg-[var(--nfs-gray)] rounded-lg">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    )
  }

  if (session?.user) {
    return (
      <div className="relative">
        {/* User Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-3 bg-[var(--nfs-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg px-4 py-2 hover:bg-[var(--nfs-yellow)] hover:text-black transition-all"
        >
          {session.user.image ? (
            <img
              src={session.user.image}
              alt={session.user.name || 'User'}
              className="w-8 h-8 rounded-full"
            />
          ) : (
            <FaUser className="text-xl" />
          )}
          <span className="font-bold">{session.user.name}</span>
        </motion.button>

        {/* Dropdown Menu */}
        {showMenu && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowMenu(false)}
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 mt-2 w-56 bg-[var(--nfs-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg shadow-xl z-20 overflow-hidden"
            >
              <Link href="/stats">
                <button
                  onClick={() => setShowMenu(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--nfs-yellow)] hover:text-black transition-all text-left"
                >
                  <FaChartBar />
                  <span>Your Stats</span>
                </button>
              </Link>

              <Link href="/leaderboard">
                <button
                  onClick={() => setShowMenu(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--nfs-yellow)] hover:text-black transition-all text-left"
                >
                  <FaTrophy />
                  <span>Leaderboard</span>
                </button>
              </Link>

              <button
                onClick={() => {
                  setShowMenu(false)
                  signOut()
                }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500 hover:text-white transition-all text-left border-t border-gray-700"
              >
                <FaSignOutAlt />
                <span>Sign Out</span>
              </button>
            </motion.div>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      {/* Guest Mode Info */}
      <div className="flex items-center gap-2 bg-[var(--nfs-gray)] rounded-lg px-4 py-2 border border-gray-700">
        <FaUser className="text-gray-400" />
        <span className="text-gray-400">Guest Mode</span>
      </div>

      {/* Sign In Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => signIn('google')}
        className="nfs-button flex items-center gap-2"
      >
        <FaGoogle />
        <span>SIGN IN WITH GOOGLE</span>
      </motion.button>
    </div>
  )
}