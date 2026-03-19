import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://smdhqjflefrqjsprijgp.supabase.co'
const supabaseKey = 'sb_publishable_V55Edw7D7MU6FQgceacWaw_Ch-RGAEZ'

export const supabase = createClient(supabaseUrl, supabaseKey)
