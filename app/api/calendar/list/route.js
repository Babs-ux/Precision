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
  if (json.error) throw new Error(JSON.stringify(json));
  return json.access_token;
}

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const dateStr = searchParams.get('date');
    if (!dateStr) return NextResponse.json({ error: 'Date is required' }, { status: 400 });

    const targetDate = new Date(dateStr);
    
    // Set range for the full day
    const timeMin = new Date(targetDate.setHours(0, 0, 0, 0)).toISOString();
    const timeMax = new Date(targetDate.setHours(23, 59, 59, 999)).toISOString();

    const refreshToken = await getRefreshTokenForUser('localuser'); 
    if (!refreshToken) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const accessToken = await getAccessTokenFromRefresh(refreshToken);

    const googleRes = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${timeMin}&timeMax=${timeMax}&singleEvents=true`,
      {
        headers: { Authorization: `Bearer ${accessToken}` }
      }
    );

    const data = await googleRes.json();
    if (!googleRes.ok) throw new Error(data.error?.message || 'Google API error');

    // Filter events to find exact start times that are now "busy"
    const busyTimes = data.items.map(event => {
      const start = new Date(event.start.dateTime || event.start.date);
      const hh = start.getHours().toString().padStart(2, '0');
      const mm = start.getMinutes().toString().padStart(2, '0');
      return `${hh}:${mm}`;
    });

    return NextResponse.json({ busyTimes });

  } catch (err) {
    console.error('List error:', err);
    return NextResponse.json({ error: 'Failed to fetch calendar data' }, { status: 500 });
  }
}
