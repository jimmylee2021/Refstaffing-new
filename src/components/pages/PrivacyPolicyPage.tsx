import type { ReactNode } from 'react'
import { privacyPolicyBlocks } from '../../data/privacyPolicy'
import SiteFooter from '../layout/SiteFooter'
import './PrivacyPolicyPage.css'

function renderPolicyBlocks() {
  const renderedBlocks: ReactNode[] = []
  let index = 0

  while (index < privacyPolicyBlocks.length) {
    const block = privacyPolicyBlocks[index]

    if (block.type === 'paragraph' && block.text.startsWith('•  ')) {
      const listStart = index
      const items: ReactNode[] = []

      while (
        index < privacyPolicyBlocks.length
        && privacyPolicyBlocks[index].type === 'paragraph'
        && privacyPolicyBlocks[index].text.startsWith('•  ')
      ) {
        items.push(
          <li key={index}>{privacyPolicyBlocks[index].text.slice(3)}</li>,
        )
        index += 1
      }

      renderedBlocks.push(<ul key={`list-${listStart}`}>{items}</ul>)
      continue
    }

    if (block.type === 'heading') {
      renderedBlocks.push(<h3 key={index}>{block.text}</h3>)
    } else {
      renderedBlocks.push(
        <p className={block.type === 'updated' ? 'privacy-policy-updated' : undefined} key={index}>
          {block.text}
        </p>,
      )
    }

    index += 1
  }

  return renderedBlocks
}

function PrivacyPolicyPage() {
  return (
    <div className="privacy-policy-page">
      <main>
        <section className="privacy-policy-hero" aria-labelledby="privacy-policy-heading">
          <div className="privacy-policy-hero-content">
            <h1 id="privacy-policy-heading">Privacy Policy</h1>
            <p>Supporting Care, Enriching Lives.</p>
            <nav className="privacy-policy-breadcrumb" aria-label="Breadcrumb">
              <span>Healthcare</span>
              <img src="/assets/arrow-right.svg" alt="" aria-hidden="true" />
              <a href="/">Home</a>
            </nav>
          </div>
        </section>

        <section className="privacy-policy-content" aria-labelledby="privacy-policy-intro">
          <span className="privacy-policy-label">Policy</span>
          <h2 id="privacy-policy-intro">About This Privacy Notice</h2>
          <div className="privacy-policy-copy">{renderPolicyBlocks()}</div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default PrivacyPolicyPage
