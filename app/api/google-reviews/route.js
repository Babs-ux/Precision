// app/api/google-reviews/route.js
import { NextResponse } from 'next/server';

const CACHE_TTL = 1000 * 60 * 15; // 15 minutes
const cache = new Map();

export async function GET(req) {
  const url = new URL(req.url);
  const placeId = url.searchParams.get('placeId');
  if (!placeId) return NextResponse.json({ error: 'placeId required' }, { status: 400 });

  const key = `google-reviews:${placeId}`;
  const now = Date.now();
  const cached = cache.get(key);
  if (cached && now - cached.ts < CACHE_TTL) return NextResponse.json(cached.data);

  const API_KEY = process.env.GOOGLE_MAPS_API_KEY;
  if (!API_KEY) return NextResponse.json({ error: 'Missing API key' }, { status: 500 });

  // request fields: reviews (up to 5), name, rating, url (maps link)
  const fields = ['name','rating','reviews','url'].join(',');
  const endpoint = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=${encodeURIComponent(fields)}&key=${encodeURIComponent(API_KEY)}`;

  try {
    const r = await fetch(endpoint);
    const json = await r.json();

    if (json.status !== 'OK') {
      return NextResponse.json({ error: json.status, details: json.error_message || null }, { status: 502 });
    }

    // place details lives in json.result
    const result = json.result || {};
    // reviews is an array (max 5). normalize to empty array if missing
    const reviews = Array.isArray(result.reviews) ? result.reviews.slice(0, 5) : [];

    const payload = {
      place: {
        name: result.name || null,
        mapsUrl: result.url || null,
        overallRating: result.rating ?? null,
      },
      reviews: reviews.map((r) => ({
        id: `${r.time}_${(r.author_name||'').replace(/\s+/g,'')}`,
        author_name: r.author_name,
        author_url: r.author_url ?? null,
        rating: r.rating,
        text: r.text,
        relative_time_description: r.relative_time_description,
        time: r.time,
      })),
    };

    cache.set(key, { ts: now, data: payload });
    return NextResponse.json(payload);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
