import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot check
    if (body.honeypot && body.honeypot.length > 0) {
      return NextResponse.json(
        { error: "Spam detected" },
        { status: 400 }
      );
    }

    // Basic validation
    if (!body.firstName || !body.lastName || !body.email || !body.phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Here you would typically send an email using:
    // - Resend (https://resend.com)
    // - SendGrid
    // - Nodemailer with SMTP
    // - Formspree
    // For now, we'll just log it and return success

    console.log("Contact form submission:", {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      serviceType: body.serviceType,
      message: body.message,
    });

    // TODO: Implement actual email sending
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: process.env.CONTACT_EMAIL || 'info@svbo-kfz.de',
    //   subject: `Neue Kontaktanfrage von ${body.firstName} ${body.lastName}`,
    //   html: `...`
    // });

    // Fallback: If no email service is configured, you could use mailto
    // or just return success and handle it manually

    return NextResponse.json(
      { message: "Nachricht erfolgreich gesendet" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Fehler beim Senden der Nachricht" },
      { status: 500 }
    );
  }
}

