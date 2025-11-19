'use client'

import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { ProgressData } from '@/types/analytics'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface ProgressChartProps {
  data: ProgressData[]
  predictedCompletion: string
}

export default function ProgressChart({ data, predictedCompletion }: ProgressChartProps) {
  const chartData = {
    labels: data.map(d => {
      const date = new Date(d.date)
      return `${date.getMonth() + 1}/${date.getDate()}`
    }),
    datasets: [
      {
        label: 'Progress %',
        data: data.map(d => d.progress),
        borderColor: '#ff00ff',
        backgroundColor: 'rgba(255, 0, 255, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#ff00ff',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#ff00ff',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: 'Velocity',
        data: data.map(d => d.velocity * 20), // Scale for visibility
        borderColor: '#00ffff',
        backgroundColor: 'transparent',
        borderDash: [5, 5],
        tension: 0.4,
        pointRadius: 2,
        yAxisID: 'velocity',
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        labels: {
          color: '#ffffff',
          font: {
            family: 'VT323',
            size: 14,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(18, 18, 26, 0.95)',
        titleColor: '#ff00ff',
        bodyColor: '#ffffff',
        borderColor: '#ff00ff',
        borderWidth: 1,
        titleFont: {
          family: 'VT323',
          size: 16,
        },
        bodyFont: {
          family: 'VT323',
          size: 14,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: '#888',
          font: {
            family: 'VT323',
          },
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: '#888',
          font: {
            family: 'VT323',
          },
        },
        min: 0,
        max: 100,
      },
      velocity: {
        position: 'right' as const,
        grid: {
          display: false,
        },
        ticks: {
          color: '#00ffff',
          font: {
            family: 'VT323',
          },
          callback: (value: number | string) => `${Number(value) / 20}x`,
        },
        min: 0,
        max: 100,
      },
    },
  }

  return (
    <div className="arcade-card p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-arcade text-sm neon-text-pink">PROGRESS & VELOCITY</h3>
        <div className="text-right">
          <p className="text-xs text-gray-400">Predicted Completion</p>
          <p className="text-sm neon-text-cyan">{new Date(predictedCompletion).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="h-64">
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}
