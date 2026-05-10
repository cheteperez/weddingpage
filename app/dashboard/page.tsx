// SERVER
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import CopyLink from './CopyLink'
import SignOutButton from './SignOutButton'

type Props = {
  searchParams: Promise<{ success?: string; saved?: string }>
}

export default async function DashboardPage({ searchParams }: Props) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { success, saved } = await searchParams

  const { data: wedding } = await supabase
    .from('weddings')
    .select('id, slug, bride_name, groom_name, wedding_date')
    .eq('user_id', user.id)
    .maybeSingle()

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? ''
  const publicUrl = wedding
    ? siteUrl
      ? `${siteUrl}/boda/${wedding.slug}`
      : `/boda/${wedding.slug}`
    : ''

  const formattedDate =
    wedding?.wedding_date
      ? new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(
          new Date((wedding.wedding_date as string) + 'T00:00:00')
        )
      : null

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 py-12"
      style={{ backgroundColor: '#FAF7F2', color: '#1C1C1C' }}
    >
      <div className="w-full max-w-[600px]">
        {success === '1' && (
          <div className="mb-6 border border-stone-300 bg-white px-5 py-4 text-sm font-sans text-stone-700">
            Tu página de boda se ha creado correctamente.
          </div>
        )}
        {saved === '1' && (
          <div
            className="mb-6 border px-5 py-4 text-sm font-sans text-stone-700"
            style={{ borderColor: '#C9A84C', backgroundColor: '#FFFDF7' }}
          >
            ¡Cambios guardados!
          </div>
        )}

        <h1 className="font-serif text-4xl font-light mb-1" style={{ color: '#1C1C1C' }}>
          Tu boda
        </h1>
        <p className="font-sans text-sm text-stone-400 mb-8">{user.email}</p>

        {wedding ? (
          <div className="border p-6 shadow-sm" style={{ borderColor: '#C9A84C' }}>
            <h2 className="font-serif text-2xl font-light mb-1" style={{ color: '#1C1C1C' }}>
              {wedding.bride_name as string} &amp; {wedding.groom_name as string}
            </h2>
            {formattedDate && (
              <p className="font-sans text-sm text-stone-500 mb-5">{formattedDate}</p>
            )}

            <div className="mb-5">
              <p className="text-xs font-sans uppercase tracking-widest text-stone-400 mb-1.5">
                Enlace público
              </p>
              <p className="font-sans text-sm text-stone-700 break-all">{publicUrl}</p>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <CopyLink url={publicUrl} />
              <a
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm font-sans rounded-sm transition-opacity hover:opacity-80"
                style={{ backgroundColor: '#C9A84C', color: '#FFFFFF' }}
              >
                Ver mi página
              </a>
              <Link
                href="/dashboard/edit"
                className="px-5 py-2.5 text-sm font-sans rounded-sm border border-stone-300 text-stone-700 transition-colors hover:bg-stone-50"
              >
                Editar
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="font-sans text-sm text-stone-500 mb-6">
              Todavía no has creado tu página de boda
            </p>
            <Link
              href="/dashboard/create"
              className="px-8 py-3 text-sm font-sans rounded-sm transition-opacity hover:opacity-80"
              style={{ backgroundColor: '#1C1C1C', color: '#FFFFFF' }}
            >
              Crear nuestra página
            </Link>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <SignOutButton />
        </div>
      </div>
    </main>
  )
}
