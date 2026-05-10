'use client'
// CLIENT

import { useState } from 'react'
import { useRouter } from 'next/navigation'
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

type UpdateField = (field: keyof FormData, value: string) => void

interface StepProps {
  data: FormData
  updateField: UpdateField
}

const INITIAL_DATA: FormData = {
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
}

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function buildSlug(brideName: string, groomName: string): string {
  return `${toSlug(brideName)}-y-${toSlug(groomName)}`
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

function Step1({ data, updateField }: StepProps) {
  return (
    <div>
      <h1 className="font-serif text-3xl font-light mb-1.5" style={{ color: '#1C1C1C' }}>
        La pareja
      </h1>
      <p className="font-sans text-sm text-stone-400 mb-8">Cuéntanos quiénes sois</p>
      <div className="space-y-7">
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
          <FieldLabel>Fecha de la boda *</FieldLabel>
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
  )
}

function Step2({ data, updateField }: StepProps) {
  return (
    <div>
      <h1 className="font-serif text-3xl font-light mb-1.5" style={{ color: '#1C1C1C' }}>
        Los lugares
      </h1>
      <p className="font-sans text-sm text-stone-400 mb-8">¿Dónde se celebrará la boda?</p>
      <div className="space-y-7">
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
  )
}

function Step3({ data, updateField }: StepProps) {
  return (
    <div>
      <h1 className="font-serif text-3xl font-light mb-1.5" style={{ color: '#1C1C1C' }}>
        Cuenta bancaria
      </h1>
      <p className="font-sans text-sm text-stone-400 mb-8">
        Para que vuestros invitados puedan haceros un regalo
      </p>
      <div className="space-y-7">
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
  )
}

export default function CreateWeddingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [data, setData] = useState<FormData>(INITIAL_DATA)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const totalSteps = 3

  const updateField: UpdateField = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  function validateStep1(): boolean {
    return (
      data.brideName.trim() !== '' &&
      data.groomName.trim() !== '' &&
      data.weddingDate !== ''
    )
  }

  function handleNext() {
    if (step === 1 && !validateStep1()) {
      setError('Por favor, introduce el nombre de la novia, el novio y la fecha de la boda.')
      return
    }
    setError(null)
    setStep(s => s + 1)
  }

  function handleBack() {
    setError(null)
    setStep(s => s - 1)
  }

  async function handleSubmit() {
    setError(null)
    setLoading(true)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setError('Sesión expirada. Por favor, inicia sesión de nuevo.')
        return
      }

      const baseSlug = buildSlug(data.brideName, data.groomName)
      let slug = baseSlug
      let counter = 1

      for (;;) {
        const { data: existing, error: queryError } = await supabase
          .from('weddings')
          .select('id')
          .eq('slug', slug)
          .maybeSingle()

        if (queryError) throw queryError
        if (!existing) break
        counter++
        slug = `${baseSlug}-${counter}`
      }

      const { error: insertError } = await supabase.from('weddings').insert({
        user_id: user.id,
        slug,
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

      if (insertError) throw insertError

      router.push('/dashboard?success=1')
    } catch {
      setError('Error al crear la boda. Por favor, inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{ backgroundColor: '#FAF7F2', color: '#1C1C1C' }}
    >
      {/* Barra de progreso */}
      <div className="w-full max-w-[480px] mb-10">
        <p className="text-center text-xs font-sans uppercase tracking-widest text-stone-400 mb-3">
          Paso {step} de {totalSteps}
        </p>
        <div className="flex gap-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div
              key={i}
              className="flex-1 h-0.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: i < step ? '#1C1C1C' : '#D9D0C7' }}
            />
          ))}
        </div>
      </div>

      {/* Contenido del paso */}
      <div className="w-full max-w-[480px]">
        {step === 1 && <Step1 data={data} updateField={updateField} />}
        {step === 2 && <Step2 data={data} updateField={updateField} />}
        {step === 3 && <Step3 data={data} updateField={updateField} />}

        {error && (
          <p className="mt-5 text-sm font-sans text-red-500">{error}</p>
        )}

        {/* Navegación */}
        <div className="flex gap-3 mt-8">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 py-3 border border-stone-300 text-sm font-sans text-stone-600 rounded-sm hover:bg-stone-50 transition-colors"
            >
              Anterior
            </button>
          )}
          {step < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 py-3 text-sm font-sans rounded-sm transition-opacity"
              style={{ backgroundColor: '#1C1C1C', color: '#FFFFFF' }}
            >
              Siguiente
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 py-3 text-sm font-sans rounded-sm transition-opacity disabled:opacity-50"
              style={{ backgroundColor: '#1C1C1C', color: '#FFFFFF' }}
            >
              {loading ? 'Creando…' : 'Crear nuestra página'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
