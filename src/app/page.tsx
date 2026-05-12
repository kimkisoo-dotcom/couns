import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50/50 p-4">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900">
          전문적인 <span className="text-primary">상담 일지</span> 관리
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          내담자와의 상담 내용을 체계적으로 기록하고 관리하세요.
          깔끔한 UI와 안전한 데이터 보관으로 상담에만 집중할 수 있습니다.
        </p>
        <div className="flex items-center justify-center gap-4 pt-8">
          <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
            시작하기
          </Link>
          <Link href="/login" className={buttonVariants({ size: "lg", variant: "outline" })}>
            로그인
          </Link>
        </div>
      </div>
    </div>
  )
}
