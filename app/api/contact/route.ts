import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json()
    const { name, email, message } = body

    // Validate the form data
    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 })
    }

    if (!email.includes("@")) {
      return NextResponse.json({ success: false, message: "Invalid email address" }, { status: 400 })
    }

    // Here you would typically send an email using a service like SendGrid, Mailgun, etc.
    // For example with SendGrid:
    //
    // const sendgridResponse = await fetch("https://api.sendgrid.com/v3/mail/send", {
    //   method: "POST",
    //   headers: {
    //     "Authorization": `Bearer ${process.env.SENDGRID_API_KEY}`,
    //     "Content-Type": "application/json"
    //   },
    //   body: JSON.stringify({
    //     personalizations: [{ to: [{ email: "your-email@example.com" }] }],
    //     from: { email: "no-reply@yoursite.com" },
    //     subject: `New contact from ${name}`,
    //     content: [{ type: "text/plain", value: `Name: ${name}\nEmail: ${email}\nMessage: ${message}` }]
    //   })
    // })

    // For now, we'll simulate a successful email send
    // In a real application, you would check the response from your email service

    // Simulate a slight delay as if we're sending an email
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Return a success response
    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully!",
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { success: false, message: "An error occurred while sending your message" },
      { status: 500 },
    )
  }
}
