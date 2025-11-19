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
} from 'chart.js'
import { AssessmentScore } from '@/types/analytics'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface AssessmentTrendChartProps {
  data: AssessmentScore[]
  cohortAverage: number
  studentAverage: number
}

export default function AssessmentTrendChart({
  data,
  cohortAverage,
  studentAverage
}: AssessmentTrendChartProps) {
  const chartData = {
    labels: data.map(d => d.topic),
    datasets: [
      {
        label: 'Your Score',
        data: data.map(d => d.score),
        borderColor: '#39ff14',
        backgroundColor: 'rgba(57, 255, 20, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#39ff14',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#39ff14',
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Cohort Average',
        data: Array(data.length).fill(cohortAverage),
        borderColor: '#ff6600',
        borderDash: [10, 5],
        pointRadius: 0,
        tension: 0,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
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
        titleColor: '#39ff14',
        bodyColor: '#ffffff',
        borderColor: '#39ff14',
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
            size: 10,
          },
          maxRotation: 45,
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
          callback: (value: number | string) => `${value}%`,
        },
        min: 0,
        max: 100,
      },
    },
  }

  const improvement = studentAverage - cohortAverage

  return (
    <div className="arcade-card p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-arcade text-sm neon-text-green">ASSESSMENT SCORES</h3>
        <div className="text-right">
          <span className={`text-sm ${improvement >= 0 ? 'neon-text-green' : 'text-red-500'}`}>
            {improvement >= 0 ? '+' : ''}{improvement}% vs cohort
          </span>
        </div>
      </div>
      <div className="h-64">
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}
