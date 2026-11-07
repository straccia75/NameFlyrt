import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    // Capturamos el país (en local será null, en Vercel lo detectará automático)
    const country = req.headers.get('x-vercel-ip-country') || 'Local/Desconocido';

    // Asegúrate de que el nombre de la tabla ('waitlist') coincida con el que creaste
    const { error } = await supabase
      .from('waitlist')
      .insert([{ email, country_code: country }]);

    if (error) {
      if (error.code === '23505') { // Código de error de Postgres si el correo ya existe
        return NextResponse.json({ error: 'Este correo ya está en la lista.' }, { status: 400 });
      }
      throw error;
    }

    return NextResponse.json({ message: '¡Sinergia iniciada!' }, { status: 200 });

  } catch (err) {
    return NextResponse.json({ error: 'Error del servidor.' }, { status: 500 });
  }
}