import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: business } = await supabase
    .from('businesses')
    .select('id, status, progress_step, progress_total, site_url, stats')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!business) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  return NextResponse.json(business)
}
