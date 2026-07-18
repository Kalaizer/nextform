import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { faq } from '../data'
import { Reveal } from './Reveal'

export function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([0])

  const toggleItem = (index: number) => {
    setOpenItems((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  }

  return (
    <section className="faq section" id="faq">
      <div className="shell faq-grid">
        <Reveal className="faq-intro">
          <span className="section-index">[07]</span>
          <p className="section-kicker">FAQ</p>
          <h2>Остались<br />вопросы?</h2>
          <p>Если не нашёл ответ, напиши нам — ответим честно и без скриптов.</p>
          <a href="mailto:hello@nextform.school">hello@nextform.school</a>
        </Reveal>
        <div className="faq-list">
          {faq.map((item, index) => {
            const open = openItems.includes(index)
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <Reveal className={`faq-item ${open ? 'faq-item--open' : ''}`} key={item.question} delay={index * 40}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                  >
                    <span>{item.question}</span>
                    <i aria-hidden="true">{open ? <Minus /> : <Plus />}</i>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="faq-panel">
                  <p>{item.answer}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
