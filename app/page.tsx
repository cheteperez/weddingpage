// SERVER
import type { ReactNode } from 'react'
import Link from 'next/link'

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
      <path d="M20 26 C10 20 12 34 20 30 C26 24 20 26 20 26Z" fill="#C9A84C" fillOpacity="0.28" />
      <path d="M26 20 C20 10 34 12 30 20 C24 26 26 20 26 20Z" fill="#C9A84C" fillOpacity="0.28" />
      <path d="M42 48 C34 44 36 54 42 50 C48 46 42 48 42 48Z" fill="#C9A84C" fillOpacity="0.2" />
      <path d="M48 42 C44 34 54 36 50 42 C46 48 48 42 48 42Z" fill="#C9A84C" fillOpacity="0.2" />
      <circle cx="70" cy="70" r="4" fill="#C9A84C" fillOpacity="0.32" />
      <circle cx="77" cy="65" r="2.2" fill="#C9A84C" fillOpacity="0.22" />
      <circle cx="65" cy="77" r="2.2" fill="#C9A84C" fillOpacity="0.22" />
      <circle cx="78" cy="74" r="1.5" fill="#C9A84C" fillOpacity="0.15" />
      <circle cx="74" cy="78" r="1.5" fill="#C9A84C" fillOpacity="0.15" />
      <circle cx="10" cy="10" r="2.5" fill="#C9A84C" fillOpacity="0.38" />
    </svg>
  )
}

function Separator() {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
      <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#C9A84C', opacity: 0.55 }} />
      <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
    </div>
  )
}

function IconUser() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4" stroke="#C9A84C" strokeWidth="1.2" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function IconDocument() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="3" width="14" height="18" rx="2" stroke="#C9A84C" strokeWidth="1.2" />
      <line x1="9" y1="8" x2="15" y2="8" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="9" y1="12" x2="15" y2="12" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="9" y1="16" x2="12" y2="16" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function IconShare() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="18" cy="5" r="2.5" stroke="#C9A84C" strokeWidth="1.2" />
      <circle cx="6" cy="12" r="2.5" stroke="#C9A84C" strokeWidth="1.2" />
      <circle cx="18" cy="19" r="2.5" stroke="#C9A84C" strokeWidth="1.2" />
      <line x1="8.4" y1="10.8" x2="15.6" y2="6.2" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="8.4" y1="13.2" x2="15.6" y2="17.8" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

type StepProps = {
  icon: ReactNode
  number: string
  title: string
  description: string
}

function Step({ icon, number, title, description }: StepProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full"
        style={{ border: '1px solid rgba(201, 168, 76, 0.35)' }}
      >
        {icon}
      </div>
      <p className="mt-4 font-serif text-xs uppercase tracking-[0.3em]" style={{ color: '#C9A84C' }}>
        {number}
      </p>
      <h3 className="mt-2 font-serif text-2xl font-light text-[#1C1C1C]">{title}</h3>
      <p className="mt-2 font-sans text-sm text-[#1C1C1C] opacity-55">{description}</p>
    </div>
  )
}

function MockupCard() {
  return (
    <div className="relative w-full max-w-xs overflow-hidden rounded-3xl bg-white px-10 py-12 shadow-2xl sm:max-w-sm"
      style={{ border: '1px solid rgba(201, 168, 76, 0.12)' }}
    >
      <FloralCorner className="absolute left-0 top-0 opacity-70" />
      <FloralCorner className="absolute bottom-0 right-0 rotate-180 opacity-70" />

      <div className="relative text-center">
        <p className="font-serif text-xs uppercase tracking-[0.35em]" style={{ color: '#C9A84C' }}>
          Os invitan a su boda
        </p>
        <h3 className="mt-5 font-serif text-4xl font-light text-[#1C1C1C]">
          Ana &amp; Juan
        </h3>
        <p className="mt-3 font-serif text-base font-light text-[#1C1C1C] opacity-60">
          12 de julio de 2025
        </p>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
          <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#C9A84C', opacity: 0.55 }} />
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
        </div>

        <p className="font-serif text-xs uppercase tracking-[0.3em]" style={{ color: '#C9A84C' }}>
          La Ceremonia
        </p>
        <p className="mt-3 font-serif text-xl font-light text-[#1C1C1C]">
          Iglesia de Santa María
        </p>
        <p className="mt-1 font-sans text-xs text-[#1C1C1C] opacity-50">
          Plaza Mayor, 1 · Toledo
        </p>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
          <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#C9A84C', opacity: 0.55 }} />
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
        </div>

        <p className="font-serif text-xs uppercase tracking-[0.3em]" style={{ color: '#C9A84C' }}>
          La Celebración
        </p>
        <p className="mt-3 font-serif text-xl font-light text-[#1C1C1C]">
          Finca Los Olivos
        </p>
        <p className="mt-1 font-sans text-xs text-[#1C1C1C] opacity-50">
          Ctra. Toledo km 45
        </p>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
          <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#C9A84C', opacity: 0.55 }} />
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.35 }} />
        </div>

        <p className="font-serif text-sm italic text-[#1C1C1C] opacity-40">
          Con amor, Ana &amp; Juan
        </p>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#1C1C1C]">

      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-28 text-center">
        <FloralCorner className="absolute left-0 top-0" />
        <FloralCorner className="absolute right-0 top-0 rotate-90" />
        <FloralCorner className="absolute bottom-0 left-0 -rotate-90" />
        <FloralCorner className="absolute bottom-0 right-0 rotate-180" />

        <p className="font-serif text-xs font-light uppercase tracking-[0.35em]" style={{ color: '#C9A84C' }}>
          WeddingPage
        </p>
        <h1 className="mt-8 max-w-2xl font-serif text-5xl font-light leading-[1.15] text-[#1C1C1C] sm:text-6xl md:text-7xl">
          La página web de vuestra boda, en minutos
        </h1>
        <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-[#1C1C1C] opacity-55 sm:text-lg">
          Crea una página elegante con la ubicación, los mapas y los datos de regalo. Compártela con vuestros invitados.
        </p>
        <Link
          href="/login"
          className="mt-10 inline-block rounded-full bg-[#1C1C1C] px-10 py-4 font-sans text-sm font-medium text-[#FAF7F2] transition-opacity hover:opacity-80"
        >
          Crear nuestra página
        </Link>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-4xl">
          <Separator />
          <div className="mt-16 text-center">
            <p className="font-serif text-xs uppercase tracking-[0.35em]" style={{ color: '#C9A84C' }}>
              Cómo funciona
            </p>
            <h2 className="mt-4 font-serif text-3xl font-light text-[#1C1C1C] sm:text-4xl">
              Tres pasos, vuestra página lista
            </h2>
          </div>
          <div className="mt-16 grid gap-14 sm:grid-cols-3 sm:gap-8">
            <Step
              icon={<IconUser />}
              number="01"
              title="Registraos"
              description="Cread una cuenta en segundos"
            />
            <Step
              icon={<IconDocument />}
              number="02"
              title="Rellenad los datos"
              description="Finca, iglesia y cuenta bancaria"
            />
            <Step
              icon={<IconShare />}
              number="03"
              title="Compartid el enlace"
              description="Vuestra página lista al momento"
            />
          </div>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-4xl">
          <Separator />
          <div className="mt-16 text-center">
            <p className="font-serif text-xs uppercase tracking-[0.35em]" style={{ color: '#C9A84C' }}>
              Ejemplo
            </p>
            <h2 className="mt-4 font-serif text-3xl font-light text-[#1C1C1C] sm:text-4xl">
              Así quedará vuestra página
            </h2>
          </div>
          <div className="mt-16 flex justify-center">
            <MockupCard />
          </div>
        </div>
      </section>

      <footer className="px-6 pb-16">
        <div className="mx-auto max-w-4xl">
          <Separator />
        </div>
        <p className="mt-10 text-center font-sans text-sm text-[#1C1C1C] opacity-40">
          WeddingPage · Hecho con amor para los que se casan
        </p>
      </footer>

    </main>
  )
}
