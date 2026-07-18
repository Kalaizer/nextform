import { ArrowUpRight } from 'lucide-react'
import { benefits } from '../data'
import { Reveal } from './Reveal'

export function Benefits() {
  return (
    <section className="benefits section" id="about">
      <div className="shell">
        <Reveal className="section-heading section-heading--split">
          <div>
            <span className="section-index">[01]</span>
            <p className="section-kicker">Почему NEXTFORM</p>
          </div>
          <h2>Учись делать продукты,<br /><span>а не просто экраны</span></h2>
        </Reveal>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Reveal key={benefit.title} className={`benefit-card ${benefit.className}`} delay={index * 70}>
                <div className="benefit-top">
                  <span className="benefit-number">0{index + 1}</span>
                  <Icon aria-hidden="true" />
                </div>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
                {index === 0 && <ArrowUpRight className="benefit-arrow" aria-hidden="true" />}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
