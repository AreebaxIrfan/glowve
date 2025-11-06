import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, fullName, phone } = await request.json()

    if (!email || !fullName) {
      return NextResponse.json({ error: "Email and full name are required" }, { status: 400 })
    }

    // For now, this is a placeholder - integrate with Resend, SendGrid, or similar
    console.log(`[v0] Premium request received:`, { email, fullName, phone })

    // In production, integrate with email service:
    // const response = await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     from: 'noreply@glowve.pk',
    //     to: process.env.ADMIN_EMAIL,
    //     subject: `New Premium Request from ${fullName}`,
    //     html: `<p>Name: ${fullName}</p><p>Email: ${email}</p><p>Phone: ${phone || 'Not provided'}</p>`,
    //   }),
    // })

    return NextResponse.json({ success: true, message: "Premium request received" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Email error:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}
