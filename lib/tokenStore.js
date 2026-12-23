// app/lib/tokenStore.js
import fs from 'fs/promises';
import path from 'path';

const STORE_DIR = path.resolve(process.cwd(), 'var');
const STORE_PATH = path.join(STORE_DIR, 'refresh-tokens.json');

async function ensureStore() {
  try {
    await fs.mkdir(STORE_DIR, { recursive: true });
    await fs.access(STORE_PATH);
  } catch (err) {
    // if file doesn't exist, create an empty store
    await fs.writeFile(STORE_PATH, JSON.stringify({}, null, 2), 'utf8');
  }
}

/**
 * Save a refresh token for a userId (dev-only file store).
 * In production replace with DB/save logic.
 */
export async function saveRefreshToken(userId, refreshToken) {
  try {
    await ensureStore();
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const json = raw ? JSON.parse(raw) : {};
    json[userId] = { refreshToken, updatedAt: new Date().toISOString() };
    await fs.writeFile(STORE_PATH, JSON.stringify(json, null, 2), 'utf8');
    console.log('[tokenStore] saved refresh token for', userId);
  } catch (err) {
    console.error('[tokenStore] save error', err);
    throw err;
  }
}


export async function getRefreshTokenForUser(userId) {
  try {
    if (process.env.DEV_REFRESH_TOKEN) {
      console.log('[tokenStore] using DEV_REFRESH_TOKEN for', userId);
      return process.env.DEV_REFRESH_TOKEN;
    }

    await ensureStore();
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const json = raw ? JSON.parse(raw) : {};
    return json[userId]?.refreshToken ?? null;
  } catch (err) {
    console.error('[tokenStore] read error', err);
    return null;
  }
}
