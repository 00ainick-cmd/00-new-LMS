import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const broadcast = await prisma.broadcast.findUnique({
      where: { id: params.id },
      include: { analytics: true },
    })

    if (!broadcast) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    return NextResponse.json(broadcast)
  } catch (error) {
    console.error('Failed to fetch broadcast:', error)
    return NextResponse.json(
      { error: 'Failed to fetch broadcast' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await prisma.broadcast.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to delete broadcast:', error)
    return NextResponse.json(
      { error: 'Failed to delete broadcast' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()

    const broadcast = await prisma.broadcast.update({
      where: { id: params.id },
      data: body,
    })

    return NextResponse.json(broadcast)
  } catch (error) {
    console.error('Failed to update broadcast:', error)
    return NextResponse.json(
      { error: 'Failed to update broadcast' },
      { status: 500 }
    )
  }
}
