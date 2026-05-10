'use client'
// CLIENT
import { useState } from 'react'

export default function CopyIban({ iban }: { iban: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(iban)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="mt-5 rounded border border-[#C9A84C] px-8 py-2.5 font-sans text-sm text-[#C9A84C] transition-colors hover:bg-[#C9A84C] hover:text-white"
    >
      {copied ? '¡Copiado!' : 'Copiar IBAN'}
    </button>
  )
}
