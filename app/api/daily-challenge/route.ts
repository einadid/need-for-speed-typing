// app/api/daily-challenge/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateWords } from '@/lib/words'

export async function GET() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  let challenge = await prisma.dailyChallenge.findUnique({
    where: { date: today },
  })

  if (!challenge) {
    const words = generateWords(50, 'medium')
    challenge = await prisma.dailyChallenge.create({
      data: {
        date: today,
        text: words.join(' '),
        targetWpm: 50 + Math.random() * 30,
        difficulty: 'medium',
      },
    })
  }

  return NextResponse.json({ challenge })
}