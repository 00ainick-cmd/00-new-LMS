'use client'

import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { ModuleTime } from '@/types/analytics'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface ModuleTimeChartProps {
  data: ModuleTime[]
}

export default function ModuleTimeChart({ data }: ModuleTimeChartProps) {
  const chartData = {
    labels: data.map(d => d.module),
    datasets: [
      {
        label: 'Hours Spent',
        data: data.map(d => d.hours),
        backgroundColor: data.map(d => d.color),
        borderColor: data.map(d => d.color),
        borderWidth: 1,
        borderRadius: 4,
        hoverBackgroundColor: data.map(d => `${d.color}cc`),
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y' as const,
    plugins: {
      legend: {
        display: false,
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
          label: (context: { parsed: { x: number } }) => {
            return `${context.parsed.x} hours`
          },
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
          callback: (value: number | string) => `${value}h`,
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#ffffff',
          font: {
            family: 'VT323',
            size: 12,
          },
        },
      },
    },
  }

  const totalHours = data.reduce((acc, d) => acc + d.hours, 0)

  return (
    <div className="arcade-card p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-arcade text-sm neon-text-green">TIME PER MODULE</h3>
        <span className="text-sm text-gray-400">Total: {totalHours}h</span>
      </div>
      <div className="h-64">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  )
}
