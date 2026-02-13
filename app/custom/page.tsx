// app/custom/page.tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedBackground from '@/components/AnimatedBackground'
import Link from 'next/link'

export default function CustomTextPage() {
  const [customText, setCustomText] = useState('')

  const startPractice = () => {
    localStorage.setItem('customText', customText)
    window.location.href = '/?mode=custom'
  }

  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <Link href="/">
            <button className="nfs-button">← BACK</button>
          </Link>
          <h1 className="nfs-title text-4xl text-[var(--nfs-yellow)]">
            CUSTOM TEXT
          </h1>
          <div className="w-24"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="Paste your custom text here..."
            className="w-full h-64 bg-[var(--nfs-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg p-6 text-white text-lg focus:outline-none resize-none"
          />

          <div className="text-center mt-6">
            <button
              onClick={startPractice}
              disabled={!customText}
              className="nfs-button text-xl px-12 py-4 disabled:opacity-50"
            >
              START PRACTICE
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}