# Verano BIM 2027 · Formulario de inscripción

Página estática (un solo `index.html`) publicada en https://verano.comunidadecd.com (Vercel, equipo TeamECD, proyecto `verano-bim-2027`).

Las respuestas se guardan en Supabase, proyecto `ecd-pmo-platform`, tabla `public.verano_bim_2027_inscripciones`.
- El navegador usa solo la clave publicable (`sb_publishable_...`).
- RLS activo: el rol `anon` solo puede hacer INSERT (en columnas permitidas y con `acepta_datos = true`). No puede leer.
- Para ver las respuestas: Supabase → Table Editor, o SQL:
  `select * from public.verano_bim_2027_inscripciones order by creado_en desc;`

Cada push a `main` se publica automáticamente en Vercel.
