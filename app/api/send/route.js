import { Resend } from 'resend';
import { NextResponse } from 'next/server';



export async function POST(req) {
  try {
    const { name, email, message } = await req.json();
    const resend = new Resend(process.env.RESEND_API_KEY);

    const data = await resend.emails.send({
      from: 'Precision Site <onboarding@resend.dev>', // Update this later with your domain
      to: ['bdumkalegbara@gmail.com'], // Where YOU want to receive the lead
      subject: `New Lead from ${name}`,
      reply_to: email,
      html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}