import { NextResponse } from 'next/server'

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await req.json()
    const { action, reason } = body // 'approved' | 'rejected'

    if (!['approved', 'rejected'].includes(action)) {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }

    // In production: update status in Payload DB & write to moderation-logs

    return NextResponse.json({
      success: true,
      id,
      status: action,
      moderatedAt: new Date().toISOString(),
      message: `Submission ${id} updated to ${action}`,
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 })
  }
}
