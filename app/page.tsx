// app/page.tsx
import Logo from '@/components/Logo'
import AnimatedBackground from '@/components/AnimatedBackground'
import TypingGame from '@/components/TypingGame'
import TimerSelector from '@/components/TimerSelector'
import DifficultySelector from '@/components/DifficultySelector'
import Speedometer from '@/components/Speedometer'
import AuthButton from '@/components/AuthButton'

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <Logo />
          <AuthButton />
        </div>

        {/* Settings */}
        <div className="max-w-6xl mx-auto mb-8 space-y-6">
          <TimerSelector />
          <DifficultySelector />
        </div>

        {/* Speedometer */}
        <div className="flex justify-center mb-8">
          <Speedometer />
        </div>

        {/* Typing Game */}
        <TypingGame />
      </div>
    </main>
  )
}