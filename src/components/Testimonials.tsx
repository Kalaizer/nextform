import { ArrowDownRight, Quote } from 'lucide-react'
import { testimonials } from '../data'
import { Reveal } from './Reveal'

export function Testimonials() {
  return (
    <section className="testimonials section">
      <div className="shell">
        <Reveal className="section-heading section-heading--compact">
          <p className="section-kicker">Что говорят выпускники</p>
          <h2>Не идеальные истории.<br /><span>Настоящий прогресс.</span></h2>
        </Reveal>
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <Reveal className="testimonial-card" key={item.name} delay={index * 70}>
              <Quote aria-hidden="true" />
              <blockquote>{item.quote}</blockquote>
              <div className="testimonial-person">
                <span className="mini-avatar">{item.name.charAt(0)}</span>
                <div><strong>{item.name}</strong><small>{item.before}<br /><b>{item.result}</b></small></div>
              </div>
              <ArrowDownRight className="testimonial-arrow" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
