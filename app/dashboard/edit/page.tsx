'use client'
// CLIENT
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

type FormData = {
  brideName: string
  groomName: string
  weddingDate: string
  customMessage: string
  venueName: string
  venueAddress: string
  churchName: string
  churchAddress: string
  bankHolder: string
  bankAccount: string
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-sans uppercase tracking-widest text-stone-400 mb-1.5">
      {children}
    </label>
  )
}

function TextInput({
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full border-b border-stone-300 bg-transparent py-2 text-sm font-sans text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-700 transition-colors"
    />
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-xs uppercase tracking-widest text-stone-300 mb-4">
      {children}
    </p>
  )
}

export default function EditWeddingPage() {
  const router = useRouter()
  const [weddingId, setWeddingId] = useState<string | null>(null)
  const [data, setData] = useState<FormData>({
    brideName: '',
    groomName: '',
    weddingDate: '',
    customMessage: '',
    venueName: '',
    venueAddress: '',
    churchName: '',
    churchAddress: '',
    bankHolder: '',
    bankAccount: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadWedding() {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      const { data: wedding, error: queryError } = await supabase
        .from('weddings')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle()

      if (queryError || !wedding) {
        router.push('/dashboard')
        return
      }

      setWeddingId(wedding.id as string)
      setData({
        brideName: (wedding.bride_name as string) ?? '',
        groomName: (wedding.groom_name as string) ?? '',
        weddingDate: (wedding.wedding_date as string) ?? '',
        customMessage: (wedding.custom_message as string) ?? '',
        venueName: (wedding.venue_name as string) ?? '',
        venueAddress: (wedding.venue_address as string) ?? '',
        churchName: (wedding.church_name as string) ?? '',
        churchAddress: (wedding.church_address as string) ?? '',
        bankHolder: (wedding.bank_holder as string) ?? '',
        bankAccount: (wedding.bank_account as string) ?? '',
      })
      setLoading(false)
    }

    loadWedding()
  }, [router])

  function updateField(field: keyof FormData, value: string) {
    setData(prev => ({ ...prev, [field]: value }))
  }

  async function handleSave() {
    if (!weddingId) return
    if (!data.brideName.trim() || !data.groomName.trim()) {
      setError('El nombre de la novia y del novio son obligatorios.')
      return
    }

    setError(null)
    setSaving(true)

    try {
      const supabase = createClient()
      const { error: updateError } = await supabase
        .from('weddings')
        .update({
          bride_name: data.brideName.trim(),
          groom_name: data.groomName.trim(),
          wedding_date: data.weddingDate || null,
          custom_message: data.customMessage.trim() || null,
          venue_name: data.venueName.trim() || null,
          venue_address: data.venueAddress.trim() || null,
          church_name: data.churchName.trim() || null,
          church_address: data.churchAddress.trim() || null,
          bank_holder: data.bankHolder.trim() || null,
          bank_account: data.bankAccount.trim() || null,
        })
        .eq('id', weddingId)

      if (updateError) throw updateError

      router.push('/dashboard?saved=1')
    } catch {
      setError('Error al guardar los cambios. Por favor, inténtalo de nuevo.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: '#FAF7F2' }}
      >
        <p className="font-sans text-sm text-stone-400">Cargando…</p>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start px-6 py-12"
      style={{ backgroundColor: '#FAF7F2', color: '#1C1C1C' }}
    >
      <div className="w-full max-w-[600px]">
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-xs font-sans uppercase tracking-widest text-stone-400 hover:text-stone-600 transition-colors"
          >
            ← Volver
          </Link>
        </div>

        <h1 className="font-serif text-3xl font-light mb-1.5" style={{ color: '#1C1C1C' }}>
          Editar boda
        </h1>
        <p className="font-sans text-sm text-stone-400 mb-8">
          Actualiza los datos de tu página de boda
        </p>

        <div className="space-y-7">
          {/* La pareja */}
          <div>
            <SectionTitle>La pareja</SectionTitle>
            <div className="space-y-5">
              <div>
                <FieldLabel>Nombre de la novia *</FieldLabel>
                <TextInput
                  value={data.brideName}
                  onChange={v => updateField('brideName', v)}
                  placeholder="Ana García"
                />
              </div>
              <div>
                <FieldLabel>Nombre del novio *</FieldLabel>
                <TextInput
                  value={data.groomName}
                  onChange={v => updateField('groomName', v)}
                  placeholder="Juan López"
                />
              </div>
              <div>
                <FieldLabel>Fecha de la boda</FieldLabel>
                <TextInput
                  type="date"
                  value={data.weddingDate}
                  onChange={v => updateField('weddingDate', v)}
                />
              </div>
              <div>
                <FieldLabel>Mensaje personalizado</FieldLabel>
                <textarea
                  value={data.customMessage}
                  onChange={e => updateField('customMessage', e.target.value)}
                  placeholder="Un mensaje especial para vuestros invitados…"
                  rows={3}
                  className="w-full border-b border-stone-300 bg-transparent py-2 text-sm font-sans text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-700 resize-none transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-stone-100" />

          {/* Los lugares */}
          <div>
            <SectionTitle>Los lugares</SectionTitle>
            <div className="space-y-5">
              <div>
                <FieldLabel>Nombre de la finca / venue</FieldLabel>
                <TextInput
                  value={data.venueName}
                  onChange={v => updateField('venueName', v)}
                  placeholder="Finca La Alameda"
                />
              </div>
              <div>
                <FieldLabel>Dirección de la finca</FieldLabel>
                <TextInput
                  value={data.venueAddress}
                  onChange={v => updateField('venueAddress', v)}
                  placeholder="Calle Ejemplo 123, Madrid"
                />
              </div>
              <div>
                <FieldLabel>Nombre de la iglesia</FieldLabel>
                <TextInput
                  value={data.churchName}
                  onChange={v => updateField('churchName', v)}
                  placeholder="Iglesia de San Isidro"
                />
              </div>
              <div>
                <FieldLabel>Dirección de la iglesia</FieldLabel>
                <TextInput
                  value={data.churchAddress}
                  onChange={v => updateField('churchAddress', v)}
                  placeholder="Plaza Mayor 1, Madrid"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-stone-100" />

          {/* Cuenta bancaria */}
          <div>
            <SectionTitle>Cuenta bancaria</SectionTitle>
            <div className="space-y-5">
              <div>
                <FieldLabel>Nombre del titular</FieldLabel>
                <TextInput
                  value={data.bankHolder}
                  onChange={v => updateField('bankHolder', v)}
                  placeholder="Ana García y Juan López"
                />
              </div>
              <div>
                <FieldLabel>IBAN</FieldLabel>
                <TextInput
                  value={data.bankAccount}
                  onChange={v => updateField('bankAccount', v)}
                  placeholder="ES00 0000 0000 0000 0000 0000"
                />
              </div>
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-5 text-sm font-sans text-red-500">{error}</p>
        )}

        <div className="flex gap-3 mt-10">
          <Link
            href="/dashboard"
            className="flex-1 py-3 border border-stone-300 text-sm font-sans text-stone-600 rounded-sm hover:bg-stone-50 transition-colors text-center"
          >
            Cancelar
          </Link>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-3 text-sm font-sans rounded-sm transition-opacity disabled:opacity-50"
            style={{ backgroundColor: '#1C1C1C', color: '#FFFFFF' }}
          >
            {saving ? 'Guardando…' : 'Guardar cambios'}
          </button>
        </div>
      </div>
    </div>
  )
}
