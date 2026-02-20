// src/components/AuthInitializer.tsx
'use client'

import { useEffect } from 'react'
import { createClient } from '@/src/lib/supabase/client'

export default function AuthInitializer() {
  useEffect(() => {
    const initializeAuth = async () => {
      const supabase = createClient()
      
      // 1. Check if the user already has a session
      const { data: { session } } = await supabase.auth.getSession()

      // 2. If no session exists, sign them in anonymously
      if (!session) {
        const { error } = await supabase.auth.signInAnonymously()
        if (error) {
          console.error('Failed to initialize anonymous session:', error.message)
        } else {
          console.log('Anonymous session created successfully!')
        }
      }
    }

    initializeAuth()
  }, [])

  return null // This component is invisible
}