'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function createLog(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const client_name = formData.get('client_name') as string
  const session_date = formData.get('session_date') as string
  const session_number = parseInt(formData.get('session_number') as string, 10)
  const content = formData.get('content') as string
  const rawKeywords = formData.get('keywords') as string
  
  const keywords = rawKeywords ? rawKeywords.split(',').map(k => k.trim()).filter(Boolean) : []

  const { error } = await supabase
    .from('counseling_logs')
    .insert([
      {
        user_id: user.id,
        client_name,
        session_date,
        session_number,
        content,
        keywords
      }
    ])

  if (error) {
    console.error('Error creating log:', error)
    // Could return error state here, for simplicity redirecting to an error page or throwing
    throw new Error('Could not create log')
  }

  revalidatePath('/dashboard')
  redirect('/dashboard')
}

export async function updateLog(id: string, formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const client_name = formData.get('client_name') as string
  const session_date = formData.get('session_date') as string
  const session_number = parseInt(formData.get('session_number') as string, 10)
  const content = formData.get('content') as string
  const rawKeywords = formData.get('keywords') as string
  
  const keywords = rawKeywords ? rawKeywords.split(',').map(k => k.trim()).filter(Boolean) : []

  const { error } = await supabase
    .from('counseling_logs')
    .update({
      client_name,
      session_date,
      session_number,
      content,
      keywords
    })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error updating log:', error)
    throw new Error('Could not update log')
  }

  revalidatePath('/dashboard')
  revalidatePath(`/dashboard/logs/${id}`)
  redirect(`/dashboard/logs/${id}`)
}

export async function deleteLog(id: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { error } = await supabase
    .from('counseling_logs')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error deleting log:', error)
    throw new Error('Could not delete log')
  }

  revalidatePath('/dashboard')
  redirect('/dashboard')
}
