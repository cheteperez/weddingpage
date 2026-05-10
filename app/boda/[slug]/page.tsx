// SERVER
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import CopyIban from './CopyIban'

type Props = {
  params: Promise<{ slug: string }>
}

type Wedding = {
  bride_name: string
  groom_name: string
  wedding_date: string | null
  church_name: string | null
  church_address: string | null
  venue_name: string | null
  venue_address: string | null
  bank_account: string | null
  bank_holder: string | null
  custom_message: string | null
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00')
  const formatted = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

function FloralCorner({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="110"
      height="110"
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M6 6 C28 28 50 50 70 70" stroke="#C9A84C" strokeWidth="0.8" strokeOpacity="0.45" />
      <path d="M6 6 C6 28 6 50 12 62" stroke="#C9A84C" strokeWidth="0.6" strokeOpacity="0.3" />
      <path d="M6 6 C28 6 50 6 62 12" stroke="#C9A84C" strokeWidth="0.6" strokeOpacity="0.3" />
      {/* Leaf pair near origin */}
      <path d="M20 26 C10 20 12 34 20 30 C26 24 20 26 20 26Z" fill="#C9A84C" fillOpacity="0.28" />
      <path d="M26 20 C20 10 34 12 30 20 C24 26 26 20 26 20Z" fill="#C9A84C" fillOpacity="0.28" />
      {/* Leaf pair mid-stem */}
      <path d="M42 48 C34 44 36 54 42 50 C48 46 42 48 42 48Z" fill="#C9A84C" fillOpacity="0.2" />
      <path d="M48 42 C44 34 54 36 50 42 C46 48 48 42 48 42Z" fill="#C9A84C" fillOpacity="0.2" />
      {/* Flower at tip */}
      <circle cx="70" cy="70" r="4" fill="#C9A84C" fillOpacity="0.32" />
      <circle cx="77" cy="65" r="2.2" fill="#C9A84C" fillOpacity="0.22" />
      <circle cx="65" cy="77" r="2.2" fill="#C9A84C" fillOpacity="0.22" />
      <circle cx="78" cy="74" r="1.5" fill="#C9A84C" fillOpacity="0.15" />
      <circle cx="74" cy="78" r="1.5" fill="#C9A84C" fillOpacity="0.15" />
      {/* Bud at origin corner */}
      <circle cx="10" cy="10" r="2.5" fill="#C9A84C" fillOpacity="0.38" />
    </svg>
  )
}

function MapEmbed({ address, title }: { address: string; title: string }) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY
  if (!key) return null
  const src = `https://www.google.com/maps/embed/v1/place?key=${key}&q=${encodeURIComponent(address)}`
  return (
    <iframe
      src={src}
      width="100%"
      height="300"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="mt-8 w-full rounded-xl"
      title={title}
    />
  )
}

function Separator() {
  return (
    <div className="my-16 flex items-center gap-4">
      <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
      <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#C9A84C', opacity: 0.55 }} />
      <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
    </div>
  )
}

export default async function BodaPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('weddings')
    .select(
      'bride_name, groom_name, wedding_date, church_name, church_address, venue_name, venue_address, bank_account, bank_holder, custom_message'
    )
    .eq('slug', slug)
    .maybeSingle()

  if (error || !data) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF7F2] px-6 text-center">
        <p className="font-serif text-7xl font-light" style={{ color: '#C9A84C' }}>
          404
        </p>
        <h1 className="mt-4 font-serif text-2xl font-light text-[#1C1C1C]">
          Esta página de boda no existe
        </h1>
        <p className="mt-3 font-sans text-sm text-[#1C1C1C] opacity-50">
          Comprueba que el enlace sea correcto.
        </p>
        <Link
          href="/"
          className="mt-10 border-b pb-0.5 font-sans text-sm transition-opacity hover:opacity-60"
          style={{ color: '#C9A84C', borderColor: '#C9A84C' }}
        >
          Volver al inicio
        </Link>
      </main>
    )
  }

  const wedding: Wedding = data
  const hasChurch = !!(wedding.church_name || wedding.church_address)
  const hasVenue = !!(wedding.venue_name || wedding.venue_address)
  const hasBank = !!wedding.bank_account

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#1C1C1C]">
      {/* ── Hero ── */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 py-28 text-center">
        <FloralCorner className="absolute left-0 top-0" />
        <FloralCorner className="absolute right-0 top-0 rotate-90" />
        <FloralCorner className="absolute bottom-0 left-0 -rotate-90" />
        <FloralCorner className="absolute bottom-0 right-0 rotate-180" />

        <p
          className="font-serif text-xs font-light uppercase tracking-[0.35em]"
          style={{ color: '#C9A84C' }}
        >
          Os invitan a su boda
        </p>
        <h1 className="mt-6 font-serif text-5xl font-light leading-tight text-[#1C1C1C] sm:text-6xl md:text-7xl lg:text-8xl">
          {wedding.bride_name} &amp; {wedding.groom_name}
        </h1>
        {wedding.wedding_date && (
          <p className="mt-6 font-serif text-xl font-light text-[#1C1C1C] opacity-60">
            {formatDate(wedding.wedding_date)}
          </p>
        )}
        {wedding.custom_message && (
          <p className="mt-8 max-w-lg font-serif text-lg font-light italic text-[#1C1C1C] opacity-55">
            &ldquo;{wedding.custom_message}&rdquo;
          </p>
        )}
      </section>

      {/* ── Content ── */}
      <div className="mx-auto max-w-2xl px-6">
        {/* Ceremonia */}
        {hasChurch && (
          <>
            <Separator />
            <section className="text-center">
              <p
                className="font-serif text-xs font-light uppercase tracking-[0.3em]"
                style={{ color: '#C9A84C' }}
              >
                La Ceremonia
              </p>
              {wedding.church_name && (
                <h2 className="mt-5 font-serif text-3xl font-light text-[#1C1C1C]">
                  {wedding.church_name}
                </h2>
              )}
              {wedding.church_address && (
                <p className="mt-2 font-sans text-sm text-[#1C1C1C] opacity-55">
                  {wedding.church_address}
                </p>
              )}
              {wedding.church_address && (
                <MapEmbed address={wedding.church_address} title={`Mapa de ${wedding.church_name ?? 'la ceremonia'}`} />
              )}
            </section>
          </>
        )}

        {/* Celebración */}
        {hasVenue && (
          <>
            <Separator />
            <section className="text-center">
              <p
                className="font-serif text-xs font-light uppercase tracking-[0.3em]"
                style={{ color: '#C9A84C' }}
              >
                La Celebración
              </p>
              {wedding.venue_name && (
                <h2 className="mt-5 font-serif text-3xl font-light text-[#1C1C1C]">
                  {wedding.venue_name}
                </h2>
              )}
              {wedding.venue_address && (
                <p className="mt-2 font-sans text-sm text-[#1C1C1C] opacity-55">
                  {wedding.venue_address}
                </p>
              )}
              {wedding.venue_address && (
                <MapEmbed address={wedding.venue_address} title={`Mapa de ${wedding.venue_name ?? 'la celebración'}`} />
              )}
            </section>
          </>
        )}

        {/* Regalo */}
        {hasBank && (
          <>
            <Separator />
            <section className="text-center">
              <p
                className="font-serif text-xs font-light uppercase tracking-[0.3em]"
                style={{ color: '#C9A84C' }}
              >
                El Regalo
              </p>
              <p className="mt-5 font-sans text-sm text-[#1C1C1C] opacity-60">
                Si quieres hacernos un regalo, puedes hacerlo mediante transferencia:
              </p>
              {wedding.bank_holder && (
                <p className="mt-6 font-serif text-xl font-light text-[#1C1C1C]">
                  {wedding.bank_holder}
                </p>
              )}
              <p className="mt-3 font-serif text-2xl font-light tracking-widest text-[#1C1C1C] sm:text-3xl">
                {wedding.bank_account}
              </p>
              <CopyIban iban={wedding.bank_account!} />
            </section>
          </>
        )}

        <Separator />
      </div>

      {/* ── Footer ── */}
      <footer className="pb-16 text-center">
        <p className="font-serif text-lg font-light italic text-[#1C1C1C] opacity-55">
          Con amor, {wedding.bride_name} &amp; {wedding.groom_name}
        </p>
        <p className="mt-2 font-sans text-xs text-[#1C1C1C] opacity-30">
          {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  )
}
