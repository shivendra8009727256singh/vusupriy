import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { policyContent } from './policyContent.js'
import './PolicyPage.css'

const navigation = [
  ['terms-and-conditions', 'Terms & Conditions', 'terms'],
  ['shipping-and-delivery', 'Shipping & Delivery', 'shipping'],
  ['returns-and-refunds', 'Returns & Refunds', 'returns'],
  ['privacy-policy', 'Privacy Policy', 'privacy'],
]

export default function PolicyPage() {
  const { policySlug } = useParams()
  const current = navigation.find(([slug]) => slug === policySlug)
  const policy = current ? policyContent[current[2]] : null
  useEffect(() => {
    if (!policy) return undefined
    const oldTitle = document.title
    document.title = `${policy.title} | Vasupriy Interiovilla`
    window.scrollTo(0, 0)
    return () => { document.title = oldTitle }
  }, [policy])
  if (!policy) return <div className="site-container policy-not-found"><h1>Policy not found</h1><Link to="/">Return home</Link></div>
  return <main className="policy-page" id="main-content">
    <div className="site-container policy-shell">
      <div className="policy-topline">VASUPRIY INTERIOVILLA PRIVATE LIMITED / CUSTOMER POLICIES</div>
      <h1>{policy.title}</h1>
      <p className="policy-date">Effective date: {policy.effectiveDate}</p>
      <div className="policy-layout">
        <nav className="policy-navigation" aria-label="Customer policy pages">
          <p>Customer policies</p>
          {navigation.map(([slug, label]) => <Link key={slug} to={`/policies/${slug}`} aria-current={policySlug === slug ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <article className="policy-article">
          {policy.blocks.map((block, index) => block.type === 'heading'
            ? <h2 key={index}>{block.text}</h2>
            : <p key={index}>{block.text}</p>)}
          <p className="policy-contact">For policy-related queries or grievances, contact management@vasupriyinteriovilla.com.</p>
        </article>
      </div>
    </div>
  </main>
}
