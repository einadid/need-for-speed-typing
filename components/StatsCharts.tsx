// components/StatsCharts.tsx
'use client'

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Props {
  races: Array<{
    wpm: number
    accuracy: number
    createdAt: string
  }>
}

export default function StatsCharts({ races }: Props) {
  const chartData = races
    .slice(0, 20)
    .reverse()
    .map((race, index) => ({
      race: index + 1,
      wpm: Math.round(race.wpm),
      accuracy: Math.round(race.accuracy),
    }))

  return (
    <div className="space-y-8">
      {/* WPM Progress */}
      <div className="bg-[var(--nfs-gray)] rounded-lg p-6">
        <h3 className="nfs-title text-xl mb-4">WPM PROGRESS</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="race" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '2px solid #DFFF00',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="wpm"
              stroke="#DFFF00"
              strokeWidth={3}
              dot={{ fill: '#DFFF00', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Accuracy */}
      <div className="bg-[var(--nfs-gray)] rounded-lg p-6">
        <h3 className="nfs-title text-xl mb-4">ACCURACY</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="race" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '2px solid #DFFF00',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="accuracy" fill="#DFFF00" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}