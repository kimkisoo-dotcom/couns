export type CounselingLog = {
  id: string
  user_id: string
  client_name: string
  session_date: string
  session_number: number
  content: string
  keywords: string[] | null
  created_at: string
}
