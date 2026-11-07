import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const isDev = process.env.NODE_ENV !== 'production';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY en .env.local (reinicia npm run dev tras editarlo).');
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!EMAIL_RE.test(email) || email.length > 254) {
      return NextResponse.json({ error: 'Ese correo no parece válido.' }, { status: 400 });
    }

    // País (en local será null, en Vercel se detecta automáticamente)
    const country = req.headers.get('x-vercel-ip-country') || 'Local/Desconocido';

    const { error } = await getSupabase()
      .from('waitlist')
      .insert([{ email, country_code: country }]);

    if (error) {
      if (error.code === '23505') {
        // El correo ya existe (restricción UNIQUE)
        return NextResponse.json({ error: 'Este correo ya está en la lista.' }, { status: 400 });
      }
      console.error('[waitlist] Supabase error:', error);
      return NextResponse.json(
        { error: isDev ? `Supabase (${error.code}): ${error.message}` : 'Error del servidor.' },
        { status: 500 },
      );
    }

    return NextResponse.json({ message: '¡Sinergia iniciada!' }, { status: 200 });
  } catch (err) {
    console.error('[waitlist] Error inesperado:', err);
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: isDev ? msg : 'Error del servidor.' }, { status: 500 });
  }
}
