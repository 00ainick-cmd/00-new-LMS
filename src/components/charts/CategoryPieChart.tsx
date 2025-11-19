'use client'

import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { CategoryProgress } from '@/types/analytics'

ChartJS.register(ArcElement, Tooltip, Legend)

interface CategoryPieChartProps {
  data: CategoryProgress[]
}

export default function CategoryPieChart({ data }: CategoryPieChartProps) {
  const chartData = {
    labels: data.map(d => d.category),
    datasets: [
      {
        data: data.map(d => d.completed),
        backgroundColor: data.map(d => d.color),
        borderColor: '#12121a',
        borderWidth: 3,
        hoverBorderColor: '#ffffff',
        hoverBorderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: '#ffffff',
          font: {
            family: 'VT323',
            size: 14,
          },
          padding: 15,
          usePointStyle: true,
          pointStyle: 'rect',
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
        callbacks: {
          label: (context: { label: string; parsed: number }) => {
            return `${context.label}: ${context.parsed}%`
          },
        },
      },
    },
  }

  const totalProgress = Math.round(
    data.reduce((acc, d) => acc + d.completed, 0) / data.length
  )

  return (
    <div className="arcade-card p-6">
      <h3 className="font-arcade text-sm neon-text-cyan mb-4">CATEGORY BREAKDOWN</h3>
      <div className="relative h-64">
        <Doughnut data={chartData} options={options} />
        <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="text-3xl font-bold neon-text-green">{totalProgress}%</p>
          <p className="text-xs text-gray-400">Overall</p>
        </div>
      </div>
    </div>
  )
}
