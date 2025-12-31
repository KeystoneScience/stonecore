import { NextResponse } from 'next/server';

type ContactRequestBody = {
  name?: string;
  email?: string;
  message?: string;
};

const WEBHOOK_URL = process.env.DISCORD_CONTACT_WEBHOOK ?? process.env.NEXT_PUBLIC_DISCORD_CONTACT_WEBHOOK;

export async function POST(request: Request) {
  if (!WEBHOOK_URL) {
    return NextResponse.json({ error: 'Contact webhook is not configured.' }, { status: 500 });
  }

  let body: ContactRequestBody;

  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
  }

  const forwardedFor = request.headers.get('x-forwarded-for');
  const ip = forwardedFor?.split(',')[0]?.trim() ?? request.headers.get('x-real-ip') ?? 'unknown';
  const userAgent = request.headers.get('user-agent') ?? 'unknown';
  const referer = request.headers.get('referer') ?? 'unknown';
  const timestamp = new Date();

  const embed = {
    title: 'New Contact Form Submission',
    color: 0x1d4ed8, // Tailwind blue-700
    timestamp: timestamp.toISOString(),
    fields: [
      {
        name: 'Name',
        value: name,
        inline: true,
      },
      {
        name: 'Email',
        value: email,
        inline: true,
      },
      {
        name: 'Message',
        value: message.length > 1024 ? `${message.slice(0, 1021)}...` : message,
      },
      {
        name: 'Request Metadata',
        value: [
          `IP: ${ip}`,
          `User-Agent: ${userAgent}`,
          `Referer: ${referer}`,
        ].join('\n'),
      },
    ],
    footer: {
      text: 'Contact form submission',
    },
  };

  const payload = {
    embeds: [embed],
  };

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Discord webhook failed:', errorText);
      return NextResponse.json({ error: 'Failed to send contact message.' }, { status: 502 });
    }
  } catch (error) {
    console.error('Discord webhook error:', error);
    return NextResponse.json({ error: 'Failed to send contact message.' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
