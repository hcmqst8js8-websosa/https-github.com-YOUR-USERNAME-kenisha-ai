import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic()

export type ResearchOutput = {
  nicheScore: number        // 1–10
  targetAudience: string
  keywords: string[]
  competitors: string[]
  productIdeas: string[]
  contentAngles: string[]
  summary: string
}

export async function runResearcher(idea: string, type: string): Promise<ResearchOutput> {
  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 2000,
    system: `You are an expert niche researcher and online business strategist.
Analyze business ideas and return structured JSON research reports.
Always respond with valid JSON only — no markdown, no prose.`,
    messages: [
      {
        role: 'user',
        content: `Research this business idea for a ${type === 'digital_products' ? 'digital products store' : 'affiliate site'}:

"${idea}"

Return a JSON object with:
- nicheScore (1-10, how profitable/viable)
- targetAudience (who this is for, 1 sentence)
- keywords (array of 8 SEO keywords)
- competitors (array of 3-5 real competitor site names)
- productIdeas (array of 5 specific product ideas for this niche)
- contentAngles (array of 5 blog/content topics)
- summary (2-3 sentence business opportunity summary)`,
      },
    ],
  })

  const text = response.content[0].type === 'text' ? response.content[0].text : ''
  return JSON.parse(text) as ResearchOutput
}
