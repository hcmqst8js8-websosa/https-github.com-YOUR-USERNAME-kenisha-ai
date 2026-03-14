import Stripe from 'stripe'
import type { BuildOutput } from './builder'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export type PublishOutput = {
  siteUrl: string
  stripeProductIds: string[]
  stripePaymentLinks: string[]
}

export async function runPublisher(build: BuildOutput): Promise<PublishOutput> {
  // 1. Create Stripe products
  const stripeProductIds: string[] = []
  const stripePaymentLinks: string[] = []

  for (const product of build.products) {
    const stripeProduct = await stripe.products.create({
      name: product.name,
      description: product.description,
    })

    const price = await stripe.prices.create({
      product: stripeProduct.id,
      unit_amount: product.price,
      currency: 'usd',
    })

    const paymentLink = await stripe.paymentLinks.create({
      line_items: [{ price: price.id, quantity: 1 }],
    })

    stripeProductIds.push(stripeProduct.id)
    stripePaymentLinks.push(paymentLink.url)
  }

  // 2. Deploy to Vercel
  const siteUrl = await deployToVercel(build)

  return { siteUrl, stripeProductIds, stripePaymentLinks }
}

async function deployToVercel(build: BuildOutput): Promise<string> {
  const token = process.env.VERCEL_API_TOKEN!
  const teamId = process.env.VERCEL_TEAM_ID

  // Create a new Vercel project
  const projectRes = await fetch('https://api.vercel.com/v9/projects', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: build.domain,
      framework: null,
      ...(teamId ? { teamId } : {}),
    }),
  })

  const project = await projectRes.json()
  const projectId = project.id ?? project.name

  // Deploy the generated HTML as a static file
  const deployRes = await fetch('https://api.vercel.com/v13/deployments', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: build.domain,
      projectId,
      files: [
        {
          file: 'index.html',
          data: Buffer.from(build.indexHtml).toString('base64'),
          encoding: 'base64',
        },
      ],
      target: 'production',
      ...(teamId ? { teamId } : {}),
    }),
  })

  const deployment = await deployRes.json()
  return `https://${deployment.url}`
}
