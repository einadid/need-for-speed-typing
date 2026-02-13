// components/Logo.tsx
'use client'

import { motion } from 'framer-motion'

export default function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-8"
    >
      <h1 className="nfs-title text-6xl md:text-8xl text-[var(--nfs-yellow)] text-glow">
        NEED FOR SPEED
      </h1>
      <p className="text-2xl mt-2 tracking-widest">TYPING TEST</p>
      <div className="w-32 h-1 bg-[var(--nfs-yellow)] mx-auto mt-4"></div>
    </motion.div>
  )
}