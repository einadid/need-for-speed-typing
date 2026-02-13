// app/api/races/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const data = await req.json()

    const {
      wpm,
      accuracy,
      duration,
      mode,
      difficulty,
      totalWords,
      correctWords,
      incorrectWords,
      totalChars,
      correctChars,
      incorrectChars,
      wordDetails,
      guestId,
    } = data

    // Save race
    const race = await prisma.race.create({
      data: {
        userId: session?.user?.id,
        wpm,
        accuracy,
        duration,
        mode,
        difficulty,
        totalWords,
        correctWords,
        incorrectWords,
        totalChars,
        correctChars,
        incorrectChars,
        wordDetails: JSON.stringify(wordDetails),
        isGuest: !session,
        guestId: session ? null : guestId,
      },
    })

    // Update user stats if logged in
    if (session?.user?.id) {
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
      })

      if (user) {
        const newTotalRaces = user.totalRaces + 1
        const newAverageWpm =
          (user.averageWpm * user.totalRaces + wpm) / newTotalRaces
        const newBestWpm = Math.max(user.bestWpm, wpm)

        // Check streak
        const lastRace = user.lastRaceDate
        const now = new Date()
        let newStreak = user.currentStreak

        if (lastRace) {
          const daysSinceLastRace = Math.floor(
            (now.getTime() - lastRace.getTime()) / (1000 * 60 * 60 * 24)
          )

          if (daysSinceLastRace === 1) {
            newStreak += 1
          } else if (daysSinceLastRace > 1) {
            newStreak = 1
          }
        } else {
          newStreak = 1
        }

        await prisma.user.update({
          where: { id: session.user.id },
          data: {
            totalRaces: newTotalRaces,
            averageWpm: newAverageWpm,
            bestWpm: newBestWpm,
            totalWords: user.totalWords + totalWords,
            currentStreak: newStreak,
            longestStreak: Math.max(user.longestStreak, newStreak),
            lastRaceDate: now,
          },
        })
      }
    }

    return NextResponse.json({ success: true, race })
  } catch (error) {
    console.error('Error saving race:', error)
    return NextResponse.json(
      { error: 'Failed to save race' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const { searchParams } = new URL(req.url)
    const guestId = searchParams.get('guestId')

    let races

    if (session?.user?.id) {
      races = await prisma.race.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' },
        take: 50,
      })
    } else if (guestId) {
      races = await prisma.race.findMany({
        where: { guestId },
        orderBy: { createdAt: 'desc' },
        take: 50,
      })
    } else {
      return NextResponse.json({ races: [] })
    }

    return NextResponse.json({ races })
  } catch (error) {
    console.error('Error fetching races:', error)
    return NextResponse.json(
      { error: 'Failed to fetch races' },
      { status: 500 }
    )
  }
}