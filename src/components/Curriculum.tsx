import { ArrowDown, CheckCircle2, FolderCheck, Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { modules, programIcons } from '../data'
import { Reveal } from './Reveal'

export function Curriculum() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="curriculum section" id="program">
      <div className="shell">
        <Reveal className="section-heading section-heading--program">
          <div>
            <span className="section-index">[03]</span>
            <p className="section-kicker">Программа курса</p>
          </div>
          <div>
            <h2>8 модулей.<br /><span>4 проекта. 1 профессия.</span></h2>
            <p>Двигаемся от продуктового мышления к сильному портфолио — шаг за шагом.</p>
          </div>
        </Reveal>

        <div className="program-list">
          {modules.map((module, index) => {
            const open = openIndex === index
            const Icon = programIcons[index]
            const panelId = `module-panel-${index}`
            const buttonId = `module-button-${index}`
            return (
              <Reveal className={`program-item ${open ? 'program-item--open' : ''}`} key={module.title} delay={index * 35}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span className="program-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="program-icon"><Icon aria-hidden="true" /></span>
                    <span className="program-title">{module.title}</span>
                    <span className="program-toggle" aria-hidden="true">{open ? <Minus /> : <Plus />}</span>
                  </button>
                </h3>
                <div
                  className="program-panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                >
                  <div className="program-panel-inner">
                    <div className="program-topics">
                      <h4>Что изучим</h4>
                      <ul>{module.topics.map((topic) => <li key={topic}><ArrowDown aria-hidden="true" /> {topic}</li>)}</ul>
                    </div>
                    <div className="program-outcome">
                      <div><FolderCheck aria-hidden="true" /><span><b>Практика</b>{module.practice}</span></div>
                      <div><CheckCircle2 aria-hidden="true" /><span><b>Результат</b>{module.result}</span></div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
