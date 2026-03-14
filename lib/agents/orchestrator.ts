import { createClient } from '@supabase/supabase-js'
import { runResearcher } from './researcher'
import { runBuilder } from './builder'
import { runPublisher } from './publisher'

// Use service role for background jobs (no cookie context)
function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

type OrchestratorInput = {
  businessId: string
  idea: string
  type: string
}

async function setStep(supabase: ReturnType<typeof getServiceClient>, businessId: string, step: number) {
  await supabase.from('businesses').update({ progress_step: step }).eq('id', businessId)
}

async function setJobStatus(
  supabase: ReturnType<typeof getServiceClient>,
  businessId: string,
  jobStep: string,
  status: string,
  output?: object
) {
  await supabase
    .from('jobs')
    .update({ status, output: output ?? null })
    .eq('business_id', businessId)
    .eq('step', jobStep)
}

export async function runOrchestrator({ businessId, idea, type }: OrchestratorInput) {
  const supabase = getServiceClient()

  // Step 1 — Research
  await setStep(supabase, businessId, 1)
  await setJobStatus(supabase, businessId, 'research', 'running')
  const research = await runResearcher(idea, type)
  await setJobStatus(supabase, businessId, 'research', 'done', research)

  // Step 2 — Build
  await setStep(supabase, businessId, 2)
  await setJobStatus(supabase, businessId, 'build', 'running')
  const build = await runBuilder(idea, type, research)
  await setJobStatus(supabase, businessId, 'build', 'done', build)

  // Step 3 — Publish
  await setStep(supabase, businessId, 3)
  await setJobStatus(supabase, businessId, 'publish', 'running')
  const publish = await runPublisher(build)
  await setJobStatus(supabase, businessId, 'publish', 'done', publish)

  // Done
  await supabase
    .from('businesses')
    .update({
      status: 'live',
      progress_step: 5,
      site_url: publish.siteUrl,
      stripe_product_id: publish.stripeProductIds[0] ?? null,
      name: build.siteName,
    })
    .eq('id', businessId)
}
