import { NextResponse } from 'next/server';
import { saveRefreshToken } from '@/lib/tokenStore';

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const code = url.searchParams.get('code');
    
    // Force the userId to 'localuser' to ensure it matches what your 
    // scheduler (create/route.js) is looking for.
    const userId = 'localuser'; 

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
    
    if (tokens.error) {
      console.error('Google token exchange error:', tokens);
      return NextResponse.json({ error: tokens }, { status: 400 });
    }

    // CRITICAL: We need to make sure we actually get a refresh_token
    if (tokens.refresh_token) {
      await saveRefreshToken(userId, tokens.refresh_token);
      console.log(`[Success] Refresh token saved for ${userId}`);
    } else {
      console.warn('⚠️ No refresh_token returned. This usually happens if you did not use prompt=consent or if you are already logged in.');
    }

    // redirect to homepage after successful authentication.
    return NextResponse.redirect(new URL('/', req.url));
  } catch (err) {
    console.error('callback error', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}