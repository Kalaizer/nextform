import { Check, MoveRight } from 'lucide-react'
import { skills } from '../data'
import { Reveal } from './Reveal'

export function Results() {
  return (
    <section className="results section">
      <div className="shell results-grid">
        <Reveal className="results-intro">
          <span className="section-index section-index--light">[02]</span>
          <p className="section-kicker section-kicker--light">Твоя точка B</p>
          <h2>После курса<br />ты сможешь</h2>
          <p>Не просто владеть инструментами, а видеть продукт целиком и влиять на результат.</p>
        </Reveal>
        <div className="skills-list">
          {skills.map((skill, index) => (
            <Reveal className="skill-row" key={skill} delay={index * 45}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{skill}</p>
              <Check aria-hidden="true" />
            </Reveal>
          ))}
        </div>
        <Reveal className="growth-map">
          <div className="growth-label"><span>Старт</span><strong>Новичок</strong></div>
          <div className="growth-track">
            <i /><i /><i /><i /><i /><i /><i /><i />
          </div>
          <MoveRight aria-hidden="true" />
          <div className="growth-label growth-label--end"><span>8 месяцев</span><strong>AI Product Designer</strong></div>
        </Reveal>
      </div>
    </section>
  )
}
