// app/api/stats/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const { searchParams } = new URL(req.url)
    const guestId = searchParams.get('guestId')

    if (session?.user?.id) {
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: {
          races: {
            orderBy: { createdAt: 'desc' },
            take: 10,
          },
          achievements: {
            include: {
              achievement: true,
            },
          },
        },
      })

      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
      }

      return NextResponse.json({
        stats: {
          totalRaces: user.totalRaces,
          bestWpm: user.bestWpm,
          averageWpm: user.averageWpm,
          totalWords: user.totalWords,
          currentStreak: user.currentStreak,
          longestStreak: user.longestStreak,
        },
        recentRaces: user.races,
        achievements: user.achievements,
      })
    } else if (guestId) {
      const races = await prisma.race.findMany({
        where: { guestId },
        orderBy: { createdAt: 'desc' },
      })

      const totalRaces = races.length
      const bestWpm = Math.max(...races.map((r) => r.wpm), 0)
      const averageWpm =
        races.reduce((sum, r) => sum + r.wpm, 0) / totalRaces || 0
      const totalWords = races.reduce((sum, r) => sum + r.totalWords, 0)

      return NextResponse.json({
        stats: {
          totalRaces,
          bestWpm,
          averageWpm,
          totalWords,
          currentStreak: 0,
          longestStreak: 0,
        },
        recentRaces: races.slice(0, 10),
        achievements: [],
      })
    }

    return NextResponse.json({
      stats: {
        totalRaces: 0,
        bestWpm: 0,
        averageWpm: 0,
        totalWords: 0,
        currentStreak: 0,
        longestStreak: 0,
      },
      recentRaces: [],
      achievements: [],
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}