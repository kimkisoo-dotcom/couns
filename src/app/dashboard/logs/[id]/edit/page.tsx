import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { updateLog } from '../../actions'
import { type CounselingLog } from '@/types'

export default async function EditLogPage(props: { params: Promise<{ id: string }> }) {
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
  const updateLogWithId = updateLog.bind(null, log.id)

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">일지 수정</h1>
        <p className="text-muted-foreground mt-2">
          상담 내용을 수정합니다.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-muted">
        <form action={updateLogWithId} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client_name">내담자 이름</Label>
              <Input 
                id="client_name" 
                name="client_name" 
                required 
                defaultValue={log.client_name} 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="session_date">상담 일자</Label>
              <Input 
                id="session_date" 
                name="session_date" 
                type="date" 
                required 
                defaultValue={log.session_date} 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="session_number">상담 회차 (숫자)</Label>
            <Input 
              id="session_number" 
              name="session_number" 
              type="number" 
              min="1" 
              required 
              defaultValue={log.session_number} 
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">상담 내용</Label>
            <Textarea 
              id="content" 
              name="content" 
              required 
              className="min-h-[200px]"
              defaultValue={log.content}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="keywords">주요 키워드 (쉼표로 구분)</Label>
            <Input 
              id="keywords" 
              name="keywords" 
              defaultValue={log.keywords?.join(', ') || ''} 
            />
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Link href={`/dashboard/logs/${log.id}`} className={buttonVariants({ variant: "outline" })}>
              취소
            </Link>
            <Button type="submit">
              저장하기
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
