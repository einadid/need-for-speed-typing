// lib/words.ts

export const WORD_LISTS = {
  easy: [
    "the", "and", "for", "are", "but", "not", "you", "all", "can", "her",
    "was", "one", "our", "out", "day", "get", "has", "him", "his", "how",
    "man", "new", "now", "old", "see", "two", "way", "who", "boy", "did",
    "its", "let", "put", "say", "she", "too", "use", "dad", "mom", "cat",
    "dog", "run", "sun", "fun", "red", "blue", "tree", "book", "look", "good",
  ],
  medium: [
    "about", "after", "again", "always", "around", "because", "before", "being",
    "below", "between", "both", "could", "during", "each", "early", "every",
    "first", "found", "great", "group", "hand", "high", "home", "house", "into",
    "know", "large", "last", "later", "little", "long", "made", "make", "many",
    "more", "most", "mother", "never", "next", "night", "number", "often", "other",
    "over", "people", "place", "point", "right", "same", "school", "should",
  ],
  hard: [
    "according", "achieve", "acknowledge", "acquire", "address", "adequate",
    "although", "ancient", "approach", "appropriate", "argument", "arrange",
    "assistance", "atmosphere", "available", "beautiful", "beginning", "behavior",
    "benefit", "between", "borough", "business", "calendar", "campaign", "capacity",
    "category", "challenge", "character", "chemical", "circumstances", "collapse",
    "colleague", "commercial", "commission", "committee", "communicate", "community",
    "comparison", "competition", "completely", "concentrate", "conclusion",
    "condition", "conference", "confidence", "configure", "consequence",
  ],
  programming: [
    "function", "variable", "constant", "interface", "component", "import",
    "export", "default", "return", "async", "await", "promise", "callback",
    "arrow", "class", "constructor", "extends", "implements", "public", "private",
    "protected", "static", "abstract", "generic", "type", "interface", "enum",
    "namespace", "module", "package", "library", "framework", "database", "query",
    "schema", "migration", "validation", "authentication", "authorization",
    "encryption", "algorithm", "iteration", "recursion", "optimization",
  ],
  quotes: [
    "The only way to do great work is to love what you do",
    "Life is what happens when you are busy making other plans",
    "The future belongs to those who believe in the beauty of their dreams",
    "Success is not final failure is not fatal it is the courage to continue that counts",
    "Believe you can and you are halfway there",
    "The only impossible journey is the one you never begin",
    "Everything you can imagine is real",
    "Do what you can with all you have wherever you are",
  ]
}

export function generateWords(count: number, difficulty: 'easy' | 'medium' | 'hard' | 'programming' | 'quotes' = 'medium'): string[] {
  const wordList = WORD_LISTS[difficulty]
  const words: string[] = []
  
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * wordList.length)
    words.push(wordList[randomIndex])
  }
  
  return words
}

export function calculateWPM(characters: number, seconds: number): number {
  if (seconds === 0) return 0
  const minutes = seconds / 60
  const words = characters / 5 // Standard: 5 characters = 1 word
  return Math.round(words / minutes)
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 100
  return Math.round((correct / total) * 100)
}