import { createHash, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * /estudio — fondo animado privado para grabar videos.
 *
 * Protegido con HTTP Basic Auth (usuario + contraseña del navegador).
 * Credenciales en variables de entorno (.env.local y Vercel):
 *   STUDIO_USER, STUDIO_PASSWORD
 * Si no están definidas, la ruta responde 404 (queda desactivada).
 *
 * El HTML vive en /studio (fuera de /public) para que no se pueda abrir sin pasar por aquí.
 */

const HTML_PATH = path.join(process.cwd(), 'studio', 'fondo-estudio.html');

const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
};

const sha = (s: string) => createHash('sha256').update(s, 'utf8').digest();
const safeEqual = (a: string, b: string) => timingSafeEqual(sha(a), sha(b));

function checkAuth(header: string | null, user: string, pass: string) {
  if (!header?.startsWith('Basic ')) return false;
  let decoded = '';
  try {
    decoded = Buffer.from(header.slice(6).trim(), 'base64').toString('utf8');
  } catch {
    return false;
  }
  const i = decoded.indexOf(':');
  if (i < 0) return false;
  // Comparar ambos siempre (tiempo constante) antes de decidir
  const okUser = safeEqual(decoded.slice(0, i), user);
  const okPass = safeEqual(decoded.slice(i + 1), pass);
  return okUser && okPass;
}

export async function GET(request: Request) {
  const user = process.env.STUDIO_USER;
  const pass = process.env.STUDIO_PASSWORD;

  if (!user || !pass || pass.length < 12) {
    return new Response('Not Found', { status: 404, headers: PRIVATE_HEADERS });
  }

  if (!checkAuth(request.headers.get('authorization'), user, pass)) {
    // Pequeña pausa para frenar ataques de fuerza bruta
    await new Promise((r) => setTimeout(r, 600));
    return new Response('Acceso restringido', {
      status: 401,
      headers: { ...PRIVATE_HEADERS, 'WWW-Authenticate': 'Basic realm="NameFlyrt Estudio", charset="UTF-8"' },
    });
  }

  const html = await readFile(HTML_PATH, 'utf8');
  return new Response(html, {
    status: 200,
    headers: { ...PRIVATE_HEADERS, 'Content-Type': 'text/html; charset=utf-8' },
  });
}
