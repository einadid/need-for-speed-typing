// components/TypingGame.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTypingStore } from '@/lib/store'
import { generateWords, calculateWPM, calculateAccuracy } from '@/lib/words'
import { FaClock, FaTachometerAlt } from 'react-icons/fa'
import { HiOutlineExclamationCircle } from 'react-icons/hi'
import toast from 'react-hot-toast'

export default function TypingGame() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [startTime, setStartTime] = useState<number>(0)
  
  const {
    isRunning,
    isPaused,
    timeLeft,
    duration,
    difficulty,
    words,
    currentWordIndex,
    currentInput,
    completedWords,
    currentWpm,
    correctChars,
    incorrectChars,
    capsLockWarning,
    setIsRunning,
    setTimeLeft,
    setWords,
    setCurrentWordIndex,
    setCurrentInput,
    addCompletedWord,
    updateStats,
    setCurrentWpm,
    resetGame,
    setCapsLockWarning,
  } = useTypingStore()

  // Initialize words
  useEffect(() => {
    const newWords = generateWords(200, difficulty)
    setWords(newWords)
  }, [difficulty])

  // Timer
  useEffect(() => {
    if (isRunning && !isPaused && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0 && isRunning) {
      handleFinish()
    }
  }, [isRunning, isPaused, timeLeft])

  // Calculate WPM in real-time
  useEffect(() => {
    if (isRunning && startTime) {
      const elapsed = (Date.now() - startTime) / 1000
      const wpm = calculateWPM(correctChars, elapsed)
      setCurrentWpm(wpm)
    }
  }, [correctChars, isRunning, startTime])

  // Caps Lock Detection
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.getModifierState && e.getModifierState('CapsLock')) {
        setCapsLockWarning(true)
      } else {
        setCapsLockWarning(false)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    window.addEventListener('keyup', handleKeyPress)
    
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      window.removeEventListener('keyup', handleKeyPress)
    }
  }, [])

  const handleStart = () => {
    resetGame()
    setIsRunning(true)
    setStartTime(Date.now())
    inputRef.current?.focus()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    
    if (!isRunning) {
      handleStart()
    }

    setCurrentInput(value)

    // Check if word is completed (space or exact match)
    if (value.endsWith(' ') || value === words[currentWordIndex]) {
      const typedWord = value.trim()
      const correctWord = words[currentWordIndex]
      
      if (typedWord === correctWord) {
        // Calculate WPM for this word
        const wordTime = (Date.now() - startTime) / 1000
        const wordWpm = calculateWPM(typedWord.length, wordTime)
        
        addCompletedWord({
          word: typedWord,
          wpm: wordWpm,
          accuracy: 100,
          timestamp: Date.now(),
        })
        
        updateStats(typedWord.length, 0)
        setCurrentInput('')
        setCurrentWordIndex(currentWordIndex + 1)
      } else if (value.endsWith(' ')) {
        // Wrong word
        const incorrectCount = Math.abs(typedWord.length - correctWord.length)
        updateStats(0, incorrectCount)
        toast.error('Wrong word!', { duration: 1000 })
      }
    }
  }

  const handleFinish = () => {
    setIsRunning(false)
    const accuracy = calculateAccuracy(correctChars, correctChars + incorrectChars)
    
    toast.success(`Test Complete! WPM: ${currentWpm}, Accuracy: ${accuracy}%`, {
      duration: 5000,
    })
    
    // Save to database or localStorage
    saveResults()
  }

  const saveResults = async () => {
    // Implementation in next section
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-8">
      {/* Header Stats */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-6">
          {/* Timer */}
          <div className="flex items-center gap-2 text-2xl">
            <FaClock className="text-[var(--nfs-yellow)]" />
            <span className="nfs-title text-[var(--nfs-yellow)]">
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
          </div>
          
          {/* WPM */}
          <div className="flex items-center gap-2 text-2xl">
            <FaTachometerAlt className="text-[var(--nfs-yellow)]" />
            <span className="nfs-title text-[var(--nfs-yellow)]">
              {currentWpm} WPM
            </span>
          </div>
        </div>

        {/* Caps Lock Warning */}
        <AnimatePresence>
          {capsLockWarning && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded"
            >
              <HiOutlineExclamationCircle size={24} />
              <span className="font-bold">CAPS LOCK IS ON</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Typing Area */}
      <div className="relative">
        {/* Words Display */}
        <div className="bg-[var(--nfs-gray)] border-2 border-[var(--nfs-light-gray)] rounded-lg p-8 mb-6 min-h-[200px] overflow-hidden">
          <div className="flex flex-wrap gap-3 text-2xl">
            {words.slice(currentWordIndex, currentWordIndex + 20).map((word, index) => (
              <motion.span
                key={`${word}-${currentWordIndex + index}`}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`
                  ${index === 0 ? 'text-[var(--nfs-yellow)] font-bold' : 'text-gray-400'}
                  ${index === 0 && currentInput && !word.startsWith(currentInput) ? 'text-red-500' : ''}
                `}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={handleInputChange}
          disabled={!isRunning && timeLeft !== duration}
          className="w-full bg-[var(--nfs-dark-gray)] border-2 border-[var(--nfs-yellow)] rounded-lg px-6 py-4 text-2xl text-white focus:outline-none focus:ring-2 focus:ring-[var(--nfs-yellow)] disabled:opacity-50"
          placeholder={isRunning ? "Type here..." : "Click to start typing..."}
        />
      </div>

      {/* Completed Words */}
      <div className="mt-8">
        <h3 className="nfs-title text-xl mb-4">COMPLETED WORDS</h3>
        <div className="flex flex-wrap gap-2">
          {completedWords.map((wordStat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="group relative"
            >
              <div className="bg-[var(--nfs-gray)] border border-[var(--nfs-yellow)] rounded px-3 py-2 cursor-pointer hover:bg-[var(--nfs-yellow)] hover:text-black transition-colors">
                {wordStat.word}
              </div>
              
              {/* Hover Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-black border border-[var(--nfs-yellow)] rounded px-3 py-2 whitespace-nowrap z-10">
                <div className="text-sm">
                  <div>WPM: {wordStat.wpm}</div>
                  <div>Accuracy: {wordStat.accuracy}%</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Start Button */}
      {!isRunning && timeLeft === duration && (
        <div className="flex justify-center mt-8">
          <button onClick={handleStart} className="nfs-button text-2xl px-12 py-4">
            START RACE
          </button>
        </div>
      )}

      {/* Restart Button */}
      {timeLeft === 0 && (
        <div className="flex justify-center mt-8">
          <button onClick={() => window.location.reload()} className="nfs-button text-2xl px-12 py-4">
            NEW RACE
          </button>
        </div>
      )}
    </div>
  )
}