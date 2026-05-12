-- 1. 테이블 생성
CREATE TABLE counseling_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  client_name TEXT NOT NULL,
  session_date DATE NOT NULL,
  session_number INTEGER NOT NULL,
  content TEXT NOT NULL,
  keywords TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 2. Row Level Security(RLS) 활성화
ALTER TABLE counseling_logs ENABLE ROW LEVEL SECURITY;

-- 3. RLS 정책 설정 (자신이 작성한 일지만 조회, 수정, 삭제 가능)
CREATE POLICY "Users can view their own logs." 
  ON counseling_logs FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own logs." 
  ON counseling_logs FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own logs." 
  ON counseling_logs FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own logs." 
  ON counseling_logs FOR DELETE 
  USING (auth.uid() = user_id);
