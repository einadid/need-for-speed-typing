// components/ThemeSelector.tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const THEMES = [
  { name: 'NFS Yellow', primary: '#DFFF00', secondary: '#050505' },
  { name: 'Cyberpunk', primary: '#FF00FF', secondary: '#00FFFF' },
  { name: 'Matrix', primary: '#00FF00', secondary: '#003300' },
  { name: 'Sunset', primary: '#FF6B6B', secondary: '#FFD93D' },
  { name: 'Ocean', primary: '#4ECDC4', secondary: '#1A535C' },
]

export default function ThemeSelector() {
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0])

  const applyTheme = (theme: typeof THEMES[0]) => {
    document.documentElement.style.setProperty('--nfs-yellow', theme.primary)
    setSelectedTheme(theme)
  }

  return (
    <div className="flex gap-3">
      {THEMES.map((theme) => (
        <motion.button
          key={theme.name}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => applyTheme(theme)}
          className="w-12 h-12 rounded-full border-4 transition-all"
          style={{
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
            borderColor: selectedTheme.name === theme.name ? '#fff' : 'transparent',
          }}
          title={theme.name}
        />
      ))}
    </div>
  )
}