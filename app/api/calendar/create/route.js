// app/api/calendar/create/route.js
import { NextResponse } from 'next/server';
import { getRefreshTokenForUser } from '@/lib/tokenStore';

async function getAccessTokenFromRefresh(refreshToken) {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });
  const json = await res.json();
  if (json.error) {
    throw new Error(JSON.stringify(json));
  }
  return json.access_token;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { userId, summary, description, startDateTime, endDateTime, timeZone, attendees = [] } = body;

    // userId should be provided by your client (or derive from session). For dev, fallback to env.
    const uid = userId || process.env.DEV_DEFAULT_USER_ID || 'localuser';

    // fetch refresh token
    const refreshToken = await getRefreshTokenForUser(uid);
    if (!refreshToken) {
      return NextResponse.json({ error: 'No refresh token for user' }, { status: 403 });
    }

    // exchange for access token
    const accessToken = await getAccessTokenFromRefresh(refreshToken);

    // create event
    const eventPayload = {
      summary,
      description,
      start: { dateTime: startDateTime, timeZone },
      end: { dateTime: endDateTime, timeZone },
      attendees: attendees.map((a) => (typeof a === 'string' ? { email: a } : a)),
    };

    const createRes = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventPayload),
    });

    const createJson = await createRes.json().catch(() => ({}));
    console.log('Google create status', createRes.status, createJson);

    if (!createRes.ok) {
      return NextResponse.json({ error: createJson }, { status: createRes.status });
    }

    return NextResponse.json({ event: createJson });
  } catch (err) {
    console.error('create error', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
