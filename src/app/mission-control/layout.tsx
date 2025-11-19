import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Agent Orchestra - Mission Control',
  description: 'Real-time monitoring and control of AI agent operations',
}

export default function MissionControlLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
