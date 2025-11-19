import { NextRequest, NextResponse } from 'next/server'

// Mock support tickets storage
const tickets: Array<{
  id: string
  userId: string
  subject: string
  description: string
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  createdAt: Date
  updatedAt: Date
}> = []

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const userId = searchParams.get('userId')

  if (userId) {
    const userTickets = tickets.filter(t => t.userId === userId)
    return NextResponse.json({ tickets: userTickets })
  }

  return NextResponse.json({ tickets })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, subject, description, priority = 'MEDIUM' } = body

    if (!userId || !subject || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const ticket = {
      id: `ticket-${Date.now()}`,
      userId,
      subject,
      description,
      status: 'OPEN' as const,
      priority: priority as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    tickets.push(ticket)

    return NextResponse.json({ ticket }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create ticket' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { ticketId, status } = body

    const ticket = tickets.find(t => t.id === ticketId)
    if (!ticket) {
      return NextResponse.json(
        { error: 'Ticket not found' },
        { status: 404 }
      )
    }

    ticket.status = status
    ticket.updatedAt = new Date()

    return NextResponse.json({ ticket })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update ticket' },
      { status: 500 }
    )
  }
}
