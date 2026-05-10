'use client'
// CLIENT
import { useState } from 'react'

export default function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="px-5 py-2.5 text-sm font-sans rounded-sm border border-stone-300 text-stone-700 transition-colors hover:bg-stone-50"
    >
      {copied ? '¡Copiado!' : 'Copiar enlace'}
    </button>
  )
}
