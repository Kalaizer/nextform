import { ArrowDownRight } from 'lucide-react'
import { audiences } from '../data'
import { Reveal } from './Reveal'

export function Audience() {
  return (
    <section className="audience section">
      <div className="shell">
        <Reveal className="section-heading section-heading--center">
          <p className="section-kicker">Три точки старта</p>
          <h2>Курс подойдёт, если ты…</h2>
        </Reveal>
        <div className="audience-grid">
          {audiences.map((item, index) => (
            <Reveal className="audience-card" key={item.title} delay={index * 80}>
              <div className="audience-card-top">
                <span>{item.number}</span>
                <ArrowDownRight aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="audience-note"><i /> {item.note}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
