import Link from 'next/link'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { createLog } from '../actions'

export default function NewLogPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">새 일지 작성</h1>
        <p className="text-muted-foreground mt-2">
          상담 내용을 상세히 기록해주세요.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-muted">
        <form action={createLog} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client_name">내담자 이름</Label>
              <Input id="client_name" name="client_name" required placeholder="홍길동" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="session_date">상담 일자</Label>
              <Input id="session_date" name="session_date" type="date" required />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="session_number">상담 회차 (숫자)</Label>
            <Input id="session_number" name="session_number" type="number" min="1" required placeholder="1" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">상담 내용</Label>
            <Textarea 
              id="content" 
              name="content" 
              required 
              placeholder="상담 내용을 입력하세요..." 
              className="min-h-[200px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="keywords">주요 키워드 (쉼표로 구분)</Label>
            <Input id="keywords" name="keywords" placeholder="우울, 진로고민, 불안" />
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>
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
