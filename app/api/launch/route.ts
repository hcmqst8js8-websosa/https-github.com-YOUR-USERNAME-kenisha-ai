import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { runOrchestrator } from '@/lib/agents/orchestrator'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { idea, type } = await req.json()
  if (!idea || !type) return NextResponse.json({ error: 'Missing idea or type' }, { status: 400 })

  // Create business row
  const { data: business, error } = await supabase
    .from('businesses')
    .insert({
      user_id: user.id,
      name: idea.slice(0, 80),
      type,
      status: 'building',
      progress_step: 0,
      progress_total: 5,
    })
    .select()
    .single()

  if (error || !business) {
    return NextResponse.json({ error: 'Failed to create business' }, { status: 500 })
  }

  // Create initial job rows
  await supabase.from('jobs').insert([
    { business_id: business.id, step: 'research', status: 'pending' },
    { business_id: business.id, step: 'build', status: 'pending' },
    { business_id: business.id, step: 'publish', status: 'pending' },
  ])

  // Fire and forget — orchestrator runs in background
  runOrchestrator({ businessId: business.id, idea, type }).catch(async (err) => {
    await supabase
      .from('businesses')
      .update({ status: 'failed' })
      .eq('id', business.id)
    console.error('[orchestrator] failed:', err)
  })

  return NextResponse.json({ businessId: business.id })
}
