import { NextResponse } from 'next/server';
import { getRefreshTokenForUser } from '@/lib/tokenStore';

async function getAccessTokenFromRefresh(refreshToken) {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error("Missing Google Client credentials in environment variables");
  }

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    client_secret: process.env.GOOGLE_CLIENT_SECRET,
    refresh_token: refreshToken,
    grant_type: 'refresh_token',
  });

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  const json = await res.json();
  if (!res.ok) {
    console.error('Google Token Exchange Error:', json);
    throw new Error(`Google OAuth Error: ${json.error_description || json.error}`);
  }

  return json.access_token;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { userId, summary, description, startDateTime, endDateTime, timeZone, attendees = [] } = body;

    const uid = userId || process.env.DEV_DEFAULT_USER_ID || 'localuser';

    const refreshToken = await getRefreshTokenForUser(uid);
    if (!refreshToken) {
      return NextResponse.json({ error: 'No refresh token for user' }, { status: 403 });
    }

    const accessToken = await getAccessTokenFromRefresh(refreshToken);

    // --- 1. CONFLICT CHECK (Moved before creation) ---
    // We use URLSearchParams to ensure the + and : in timestamps are encoded correctly
    const checkQueryParams = new URLSearchParams({
      timeMin: startDateTime,
      timeMax: endDateTime,
      singleEvents: 'true',
      timeZone: timeZone
    });

    const checkRes = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events?${checkQueryParams.toString()}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    
    const checkData = await checkRes.json();

    if (checkData.items && checkData.items.length > 0) {
      console.log('--- CONFLICT DETECTED ---');
      console.log('Existing events found:', checkData.items.length);
      checkData.items.forEach(item => console.log(`- ${item.summary} (${item.start.dateTime})`));
      
      return NextResponse.json(
        { error: { message: 'This slot is already booked. Please try another time.' } }, 
        { status: 409 }
      );
    }

    // --- 2. CREATE EVENT ---
    const eventPayload = {
      summary,
      description,
      start: { dateTime: startDateTime, timeZone },
      end: { dateTime: endDateTime, timeZone },
      attendees: attendees.map((a) => (typeof a === 'string' ? { email: a } : a)),
    };

    const createRes = await fetch(
      'https://www.googleapis.com/calendar/v3/calendars/primary/events?sendUpdates=all',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventPayload),
      }
    );

    const createJson = await createRes.json().catch(() => ({}));
    
    if (!createRes.ok) {
      console.error('Google Calendar Create Error:', createJson);
      return NextResponse.json({ error: createJson }, { status: createRes.status });
    }

    console.log('Successfully created event:', createJson.id);
    return NextResponse.json({ event: createJson });

  } catch (err) {
    console.error('Internal Server Error:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}