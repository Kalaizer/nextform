import { ArrowRight } from 'lucide-react'
import { rhythm } from '../data'
import { Reveal } from './Reveal'

export function LearningFormat() {
  return (
    <section className="learning-format section">
      <div className="shell">
        <Reveal className="section-heading section-heading--split">
          <div>
            <span className="section-index">[05]</span>
            <p className="section-kicker">Формат обучения</p>
          </div>
          <h2>Неделя, в которой<br /><span>всё складывается</span></h2>
        </Reveal>
        <div className="rhythm-route">
          <div className="rhythm-line" aria-hidden="true" />
          {rhythm.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal className="rhythm-step" key={item.title} delay={index * 70}>
                <div className="rhythm-index">{index + 1}</div>
                <div className="rhythm-icon"><Icon aria-hidden="true" /></div>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
                {index < rhythm.length - 1 && <ArrowRight className="rhythm-arrow" aria-hidden="true" />}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
