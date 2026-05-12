import { createClient } from '@/utils/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { type CounselingLog } from '@/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return null // Middleware handles redirect
  }

  // Fetch stats and recent logs
  const { data: logs, count } = await supabase
    .from('counseling_logs')
    .select('*', { count: 'exact' })
    .eq('user_id', user.id)
    .order('session_date', { ascending: false })
    .limit(5)

  const typedLogs = logs as CounselingLog[] | null

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground mt-2">
          상담 진행 현황과 최근 작성된 일지를 확인하세요.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">전체 상담 횟수</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{count || 0}건</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">최근 상담 일지</h2>
        {typedLogs && typedLogs.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {typedLogs.map((log) => (
              <Link key={log.id} href={`/dashboard/logs/${log.id}`}>
                <Card className="hover:bg-muted/50 transition-colors h-full flex flex-col cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{log.client_name}</CardTitle>
                      <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {log.session_number}회차
                      </span>
                    </div>
                    <CardDescription>{log.session_date}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {log.content}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center text-muted-foreground">
            <p>아직 작성된 상담 일지가 없습니다.</p>
            <Link href="/dashboard/logs/new" className="text-primary hover:underline mt-2 inline-block">
              첫 일지 작성하기
            </Link>
          </Card>
        )}
      </div>
    </div>
  )
}
