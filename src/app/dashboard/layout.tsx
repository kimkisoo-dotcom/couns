import Link from 'next/link'
import { logout } from '@/app/login/actions'
import { Button } from '@/components/ui/button'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="text-xl font-bold tracking-tight text-primary">
            Counseling Log
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/logs/new">
              <Button variant="outline">새 일지 작성</Button>
            </Link>
            <form action={logout}>
              <Button variant="ghost" type="submit">
                로그아웃
              </Button>
            </form>
          </div>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
