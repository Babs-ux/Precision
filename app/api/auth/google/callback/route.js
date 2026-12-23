// app/api/auth/google/callback/route.js
import { NextResponse } from 'next/server';
import { saveRefreshToken } from '@/lib/tokenStore';

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const code = url.searchParams.get('code');
    const userIdParam = url.searchParams.get('user'); // optional helper
    const userId = userIdParam || process.env.DEV_DEFAULT_USER_ID || 'localuser';

    if (!code) {
      return NextResponse.json({ error: 'Missing code' }, { status: 400 });
    }

    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        grant_type: 'authorization_code',
      }),
    });

    const tokens = await tokenRes.json();
    console.log('Google tokens response:', tokens);

    if (tokens.error) {
      return NextResponse.json({ error: tokens }, { status: 400 });
    }

    // tokens.refresh_token may be undefined if user previously authorized without prompt=consent
    if (tokens.refresh_token) {
      await saveRefreshToken(userId, tokens.refresh_token);
    } else {
      console.warn('No refresh_token returned — you may need prompt=consent or store previously obtained token.');
    }

    // return tokens (for dev); in production redirect to an app page
    return NextResponse.json({ ok: true, tokens, savedForUser: userId });
  } catch (err) {
    console.error('callback error', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
