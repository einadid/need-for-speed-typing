// app/api/multiplayer/room/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { pusherServer } from '@/lib/pusher'
import { nanoid } from 'nanoid'

const rooms = new Map<string, {
  id: string
  players: Array<{ id: string; name: string; ready: boolean }>
  status: 'waiting' | 'racing' | 'finished'
  text: string[]
  createdAt: number
}>()

// Create Room
export async function POST(req: NextRequest) {
  try {
    const { playerName, playerId } = await req.json()

    const roomId = nanoid(8)
    const room = {
      id: roomId,
      players: [{ id: playerId, name: playerName, ready: false }],
      status: 'waiting' as const,
      text: [],
      createdAt: Date.now(),
    }

    rooms.set(roomId, room)

    await pusherServer.trigger(`room-${roomId}`, 'room-created', room)

    return NextResponse.json({ room })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create room' }, { status: 500 })
  }
}

// Get Room
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const roomId = searchParams.get('roomId')

    if (!roomId) {
      return NextResponse.json({ error: 'Room ID required' }, { status: 400 })
    }

    const room = rooms.get(roomId)
    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 })
    }

    return NextResponse.json({ room })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get room' }, { status: 500 })
  }
}

// Join Room
export async function PUT(req: NextRequest) {
  try {
    const { roomId, playerId, playerName } = await req.json()

    const room = rooms.get(roomId)
    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 })
    }

    if (room.players.length >= 5) {
      return NextResponse.json({ error: 'Room is full' }, { status: 400 })
    }

    room.players.push({ id: playerId, name: playerName, ready: false })

    await pusherServer.trigger(`room-${roomId}`, 'player-joined', {
      playerId,
      playerName,
      players: room.players,
    })

    return NextResponse.json({ room })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to join room' }, { status: 500 })
  }
}