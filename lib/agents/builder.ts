import Anthropic from '@anthropic-ai/sdk'
import type { ResearchOutput } from './researcher'

const client = new Anthropic()

export type BuildOutput = {
  siteName: string
  domain: string           // suggested domain slug
  heroHeadline: string
  heroSubline: string
  products: Array<{
    name: string
    description: string
    price: number          // in cents
    features: string[]
  }>
  pages: Array<{
    slug: string
    title: string
    content: string        // markdown
  }>
  indexHtml: string        // full Next.js-ready landing page HTML
}

export async function runBuilder(
  idea: string,
  type: string,
  research: ResearchOutput
): Promise<BuildOutput> {
  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 4000,
    system: `You are an expert web builder and copywriter.
You generate complete, production-ready website content and product definitions.
Always respond with valid JSON only — no markdown fences, no prose.`,
    messages: [
      {
        role: 'user',
        content: `Build a ${type === 'digital_products' ? 'digital products store' : 'affiliate content site'} for:

Idea: "${idea}"
Target audience: ${research.targetAudience}
Keywords: ${research.keywords.join(', ')}
Opportunity: ${research.summary}

Return a JSON object with:
- siteName (short brand name, 2-3 words)
- domain (slug for the domain, e.g. "promptpacks")
- heroHeadline (punchy headline, max 8 words)
- heroSubline (supporting line, max 15 words)
- products (array of ${type === 'digital_products' ? '3 digital products' : '3 affiliate content pieces'} with name, description, price in cents, features array)
- pages (array with "about" and "blog" pages, each with slug, title, content in markdown)
- indexHtml (a complete, styled, single-file HTML landing page using Tailwind CDN — hero, product cards, CTA, footer)`,
      },
    ],
  })

  const text = response.content[0].type === 'text' ? response.content[0].text : ''
  return JSON.parse(text) as BuildOutput
}
