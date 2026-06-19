import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://lxvrrexcbaoqrrjeumvj.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4dnJyZXhjYmFvcXJyamV1bXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxNTM4MjYsImV4cCI6MjA5NTcyOTgyNn0.SiF_h51tOHbyxPZ-mJZBvCmnfqF-JXtT2Eq2TlnLem0"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)