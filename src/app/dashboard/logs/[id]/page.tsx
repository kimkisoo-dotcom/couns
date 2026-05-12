import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button, buttonVariants } from '@/components/ui/button'
import { deleteLog } from '../actions'
import { type CounselingLog } from '@/types'

export default async function LogDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const supabase = await createClient()

  const { data: logData, error } = await supabase
    .from('counseling_logs')
    .select('*')
    .eq('id', params.id)
    .single()

  if (error || !logData) {
    notFound()
  }

  const log = logData as CounselingLog

  // For server action delete button
  const deleteLogWithId = deleteLog.bind(null, log.id)

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
            &larr; 돌아가기
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/dashboard/logs/${log.id}/edit`} className={buttonVariants({ variant: "outline" })}>
            수정
          </Link>
          <form action={deleteLogWithId}>
            <Button variant="destructive" type="submit">삭제</Button>
          </form>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-sm border border-muted space-y-6">
        <div className="border-b pb-6 space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{log.client_name}</h1>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
              {log.session_number}회차
            </span>
          </div>
          <p className="text-muted-foreground">{log.session_date}</p>
        </div>

        <div className="prose prose-gray max-w-none">
          <h3 className="text-lg font-semibold mb-2">상담 내용</h3>
          <p className="whitespace-pre-wrap leading-relaxed">{log.content}</p>
        </div>

        {log.keywords && log.keywords.length > 0 && (
          <div className="pt-6 border-t space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground">주요 키워드</h3>
            <div className="flex flex-wrap gap-2">
              {log.keywords.map((keyword, i) => (
                <span key={i} className="bg-muted px-2 py-1 rounded-md text-sm">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
