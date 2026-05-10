'use client'
// CLIENT
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function SignOutButton() {
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <button
      onClick={handleSignOut}
      className="text-sm font-sans text-stone-400 hover:text-stone-700 transition-colors"
    >
      Cerrar sesión
    </button>
  )
}
