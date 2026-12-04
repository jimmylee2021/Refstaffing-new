import { useState } from 'react'
import {
  aboutFaqCategories,
  aboutFaqs,
  type AboutFaqCategory,
} from '../../../data/aboutContent'

function AboutFaqSection() {
  const [activeCategory, setActiveCategory] = useState<AboutFaqCategory>('General')
  const [openQuestion, setOpenQuestion] = useState<string | null>(aboutFaqs[0].question)
  const filteredFaqs =
    activeCategory === 'General'
      ? aboutFaqs
      : aboutFaqs.filter((faq) => faq.category === activeCategory)

  function selectCategory(category: AboutFaqCategory) {
    setActiveCategory(category)
    setOpenQuestion(
      aboutFaqs.find((faq) => faq.category === category)?.question ?? null,
    )
  }

  return (
    <section className="faq-section about-faq-section" id="about-faq">
      <div className="faq-heading">
        <h2>Frequently Asked Questions</h2>
        <p>
          Clear answers to common questions about our platform, services and
          application
        </p>
      </div>

      <div className="faq-tabs" role="tablist" aria-label="Frequently asked questions">
        {aboutFaqCategories.map((category) => (
          <button
            key={category}
            id={`faq-tab-${category.toLowerCase()}`}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={activeCategory === category ? 'active' : ''}
            aria-controls="faq-list"
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div
        className="faq-list"
        id="faq-list"
        role="tabpanel"
        aria-labelledby={`faq-tab-${activeCategory.toLowerCase()}`}
      >
        {filteredFaqs.map((faq) => {
          const isOpen = openQuestion === faq.question
          const answerId = `faq-answer-${faq.category.toLowerCase()}`

          return (
            <article
              className={`faq-item${isOpen ? ' open' : ''}`}
              key={faq.question}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenQuestion(isOpen ? null : faq.question)}
              >
                <span className="faq-question">{faq.question}</span>
                <svg className="faq-chevron" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <p id={answerId} hidden={!isOpen}>
                {faq.answer}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default AboutFaqSection
