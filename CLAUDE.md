# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**WeddingPage** — generador de landing pages personalizadas para bodas.

## Stack

- **Next.js 16.2** (App Router, Turbopack en dev)
- **TypeScript** estricto (`strict: true`, sin `any`)
- **Tailwind CSS 3** — fuentes: `font-sans` = Inter, `font-serif` = Cormorant Garamond (via CSS vars `--font-inter` / `--font-cormorant`)
- **Supabase** — auth (Email/Password) + PostgreSQL via `@supabase/ssr`

## Commands

```bash
npm run dev      # Next.js dev server en http://localhost:3000 (Turbopack)
npm run build    # Build de producción
npm run lint     # ESLint
npx tsc --noEmit # Type-check sin emitir
```

> En esta máquina `npm` y `npx` requieren PATH extendido. Usar `npm.cmd` / `npx.cmd` en PowerShell si los comandos no se reconocen.

## Route structure

```
app/
  layout.tsx                     # Layout raíz (fuentes, metadata)
  page.tsx                       # Home público /
  (auth)/login/page.tsx          # Login + registro /login
  dashboard/page.tsx             # Panel del usuario /dashboard  [protegida]
  dashboard/create/page.tsx      # Formulario multi-paso crear boda /dashboard/create  [protegida]
  dashboard/edit/page.tsx        # Edición de boda existente /dashboard/edit  [protegida]
  boda/[slug]/page.tsx           # Página pública de boda /boda/:slug
```

`proxy.ts` (raíz) protege `/dashboard`: redirige a `/login` si no hay sesión y refresca el token Supabase en cada request.

## Supabase

### Clientes

| Fichero | Cuándo usarlo |
|---------|---------------|
| `lib/supabase/client.ts` | Client Components (`'use client'`) — usa `createBrowserClient` |
| `lib/supabase/server.ts` | Server Components y Route Handlers — usa `createServerClient` + `cookies()` de `next/headers` |

Ambos exportan `createClient()`. En Server Components siempre `await createClient()`.

### Tabla principal: `weddings`

```
id            uuid PK
user_id       uuid → auth.users (cascade delete)
slug          text UNIQUE NOT NULL
bride_name    text NOT NULL
groom_name    text NOT NULL
wedding_date  date
venue_name / venue_address / venue_lat / venue_lng
church_name / church_address / church_lat / church_lng
bank_account / bank_holder
custom_message
created_at / updated_at  timestamptz
```

RLS activa: política `"Owner full access"` (`auth.uid() = user_id`) + política `"Public read by slug"` (select sin restricción).

El schema SQL está en `supabase/schema.sql`.

### Variables de entorno

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_GOOGLE_MAPS_KEY=   # Google Maps Embed API key (dejar vacío desactiva los mapas)
NEXT_PUBLIC_SITE_URL=          # Dominio de producción, ej: https://miboda.com (dejar vacío en local)
```

Definidas en `.env.local` (excluido de git). `.env` es la plantilla vacía que sí se commitea.

`NEXT_PUBLIC_SITE_URL` se usa en `/dashboard` para construir la URL pública completa que se muestra y copia. Vacía en local; rellenar en Vercel tras el primer deploy.

## Component convention

- **Server Components por defecto** — primera línea del fichero: `// SERVER`
- **Client Components solo cuando hay interactividad** (`useState`, handlers, etc.) — primera línea: `'use client'` seguida de `// CLIENT`
- Nunca importar `lib/supabase/server.ts` desde un Client Component.

## Estado del MVP

| Ruta | Estado | Notas |
|------|--------|-------|
| `/login` | ✅ Completo | Login + registro Email/Password |
| `/dashboard/create` | ✅ Completo | Formulario 3 pasos: pareja → lugares → cuenta bancaria |
| `/dashboard` | ✅ Completo | Tarjeta con nombres/fecha/enlace público; botones Copiar enlace, Ver mi página, Editar, Cerrar sesión; estado vacío si no hay boda; banners `?success=1` y `?saved=1` |
| `/dashboard/edit` | ✅ Completo | Formulario single-step pre-rellenado con todos los campos; guarda con `.update()` sin regenerar slug; redirige a `/dashboard?saved=1` |
| `/boda/[slug]` | ✅ Completo | Landing page pública confirmada: hero, ceremonia, celebración, regalo, footer |
| Home marketing `/` | ✅ Completo | Hero, cómo funciona (3 pasos), tarjeta mockup, footer; meta tags + Open Graph |

**Scope MVP:** sin sección de transporte ni formulario RSVP.

**MVP completo — listo para deploy en Vercel.**

## Deploy en Vercel

- `next.config.ts` — configuración mínima, compatible con Vercel sin cambios
- `vercel.json` — no necesario para Next.js App Router estándar
- `.env` — plantilla vacía commiteada con las 4 variables requeridas:
  - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — proyecto Supabase
  - `NEXT_PUBLIC_GOOGLE_MAPS_KEY` — Google Maps Embed API (vacía desactiva mapas)
  - `NEXT_PUBLIC_SITE_URL` — dominio de producción; rellenar en Vercel tras el primer deploy

## Detalles de implementación

### Lógica de slug (`dashboard/create`)

`buildSlug(brideName, groomName)` → `nombre-novia-y-nombre-novio` en minúsculas sin tildes.  
Si el slug ya existe en Supabase se añade sufijo numérico: `ana-y-juan-2`, `ana-y-juan-3`, etc.  
El slug **no se regenera** al editar en `/dashboard/edit`.

### `/dashboard` — Client Components aislados

- **`CopyLink.tsx`** (`app/dashboard/CopyLink.tsx`) — copia la URL pública al portapapeles; muestra "¡Copiado!" 2 s
- **`SignOutButton.tsx`** (`app/dashboard/SignOutButton.tsx`) — llama `supabase.auth.signOut()` y redirige a `/login`

### `/boda/[slug]` — detalles de implementación

- **Server Component** — lee `weddings` por slug con `maybeSingle()`; 404 elegante si no existe
- **Secciones condicionales**: Ceremonia, Celebración y Regalo solo aparecen si tienen datos en la BD
- **Mapas**: Google Maps Embed API via `NEXT_PUBLIC_GOOGLE_MAPS_KEY`; si la key está vacía los mapas no se renderizan
- **`CopyIban.tsx`** (`app/boda/[slug]/CopyIban.tsx`) — único Client Component de la ruta; copia IBAN al portapapeles y muestra "¡Copiado!" 2 s
- **Fecha**: formateada en español con `Intl.DateTimeFormat('es-ES')` en el servidor
- **Diseño**: fondo crema `#FAF7F2`, separadores dorados `#C9A84C`, SVG floral en esquinas del hero
