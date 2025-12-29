import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vopyhhhxwyivqmtvppbe.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvcHloaGh4d3lpdnFtdHZwcGJlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzAwMDczNSwiZXhwIjoyMDgyNTc2NzM1fQ.9yzgNl7UZw-cri_WvgZIVkM0cuYY0DAwF-EJnoI9KPw'

export const supabase = createClient(supabaseUrl, supabaseKey)