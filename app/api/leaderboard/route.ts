// app/api/leaderboard/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const period = searchParams.get('period') || 'alltime'
    const category = searchParams.get('category') || 'wpm'

    let dateFilter = {}

    if (period === 'daily') {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      dateFilter = { createdAt: { gte: today } }
    } else if (period === 'weekly') {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      dateFilter = { createdAt: { gte: weekAgo } }
    } else if (period === 'monthly') {
      const monthAgo = new Date()
      monthAgo.setMonth(monthAgo.getMonth() - 1)
      dateFilter = { createdAt: { gte: monthAgo } }
    }

    let leaderboard

    if (category === 'wpm') {
      leaderboard = await prisma.user.findMany({
        where: {
          races: {
            some: dateFilter,
          },
        },
        select: {
          id: true,
          name: true,
          image: true,
          bestWpm: true,
          averageWpm: true,
          totalRaces: true,
        },
        orderBy: {
          bestWpm: 'desc',
        },
        take: 100,
      })
    } else if (category === 'races') {
      leaderboard = await prisma.user.findMany({
        where: {
          races: {
            some: dateFilter,
          },
        },
        select: {
          id: true,
          name: true,
          image: true,
          bestWpm: true,
          averageWpm: true,
          totalRaces: true,
        },
        orderBy: {
          totalRaces: 'desc',
        },
        take: 100,
      })
    }

    return NextResponse.json({ leaderboard })
  } catch (error) {
    console.error('Error fetching leaderboard:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    )
  }
}