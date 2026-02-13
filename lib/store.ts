// lib/store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WordStat {
  word: string
  wpm: number
  accuracy: number
  timestamp: number
}

interface TypingState {
  // Game State
  isRunning: boolean
  isPaused: boolean
  timeLeft: number
  duration: number
  mode: '1min' | '2min' | '3min' | 'custom'
  difficulty: 'easy' | 'medium' | 'hard' | 'programming' | 'quotes'
  
  // Typing Data
  words: string[]
  currentWordIndex: number
  currentInput: string
  completedWords: WordStat[]
  
  // Stats
  correctChars: number
  incorrectChars: number
  totalChars: number
  currentWpm: number
  
  // Settings
  soundEnabled: boolean
  capsLockWarning: boolean
  
  // Actions
  setIsRunning: (running: boolean) => void
  setIsPaused: (paused: boolean) => void
  setTimeLeft: (time: number) => void
  setDuration: (duration: number) => void
  setMode: (mode: '1min' | '2min' | '3min' | 'custom') => void
  setDifficulty: (difficulty: 'easy' | 'medium' | 'hard' | 'programming' | 'quotes') => void
  setWords: (words: string[]) => void
  setCurrentWordIndex: (index: number) => void
  setCurrentInput: (input: string) => void
  addCompletedWord: (word: WordStat) => void
  updateStats: (correct: number, incorrect: number) => void
  setCurrentWpm: (wpm: number) => void
  resetGame: () => void
  toggleSound: () => void
  setCapsLockWarning: (warning: boolean) => void
}

export const useTypingStore = create<TypingState>()(
  persist(
    (set) => ({
      // Initial State
      isRunning: false,
      isPaused: false,
      timeLeft: 60,
      duration: 60,
      mode: '1min',
      difficulty: 'medium',
      words: [],
      currentWordIndex: 0,
      currentInput: '',
      completedWords: [],
      correctChars: 0,
      incorrectChars: 0,
      totalChars: 0,
      currentWpm: 0,
      soundEnabled: true,
      capsLockWarning: false,
      
      // Actions
      setIsRunning: (running) => set({ isRunning: running }),
      setIsPaused: (paused) => set({ isPaused: paused }),
      setTimeLeft: (time) => set({ timeLeft: time }),
      setDuration: (duration) => set({ duration, timeLeft: duration }),
      setMode: (mode) => {
        const durations = { '1min': 60, '2min': 120, '3min': 180, 'custom': 60 }
        set({ mode, duration: durations[mode], timeLeft: durations[mode] })
      },
      setDifficulty: (difficulty) => set({ difficulty }),
      setWords: (words) => set({ words }),
      setCurrentWordIndex: (index) => set({ currentWordIndex: index }),
      setCurrentInput: (input) => set({ currentInput: input }),
      addCompletedWord: (word) => set((state) => ({
        completedWords: [...state.completedWords, word]
      })),
      updateStats: (correct, incorrect) => set((state) => ({
        correctChars: state.correctChars + correct,
        incorrectChars: state.incorrectChars + incorrect,
        totalChars: state.totalChars + correct + incorrect,
      })),
      setCurrentWpm: (wpm) => set({ currentWpm: wpm }),
      resetGame: () => set({
        isRunning: false,
        isPaused: false,
        currentWordIndex: 0,
        currentInput: '',
        completedWords: [],
        correctChars: 0,
        incorrectChars: 0,
        totalChars: 0,
        currentWpm: 0,
      }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setCapsLockWarning: (warning) => set({ capsLockWarning: warning }),
    }),
    {
      name: 'typing-storage',
      partialize: (state) => ({ 
        soundEnabled: state.soundEnabled,
        difficulty: state.difficulty,
        mode: state.mode,
      })
    }
  )
)