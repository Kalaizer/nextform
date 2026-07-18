import { ArrowDownRight, ArrowRight, MoveUpRight, Play } from 'lucide-react'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <main id="main-content">
      <section className="hero section" id="top">
        <div className="hero-grid shell">
          <div className="hero-content">
            <Reveal>
              <div className="eyebrow"><span className="eyebrow-dot" /> Новая профессия в digital</div>
              <h1>Стань <span className="title-pill">AI Product</span> Designer за <em>8 месяцев</em></h1>
              <p className="hero-lead">Освой продуктовый дизайн, исследования, интерфейсы и AI-инструменты. Собери четыре проекта и подготовься к первой работе в digital.</p>
              <div className="hero-actions">
                <a className="button button--accent button--large" href="#program">Получить программу <ArrowDownRight /></a>
                <a className="text-link" href="#projects"><span><Play fill="currentColor" /></span> Смотреть работы</a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <dl className="hero-facts">
                <div><dt>Старт</dt><dd>15 сентября</dd></div>
                <div><dt>Длительность</dt><dd>8 месяцев</dd></div>
                <div><dt>Формат</dt><dd>Онлайн · 10 ч/нед</dd></div>
              </dl>
            </Reveal>
          </div>

          <Reveal className="hero-visual-wrap" delay={180}>
            <div className="hero-visual" aria-label="Абстрактная схема продуктового процесса: исследование, прототип и тестирование" role="img">
              <div className="visual-grid" />
              <div className="orbit orbit--one" />
              <div className="orbit orbit--two" />
              <div className="visual-card visual-card--brief">
                <span>01 / DISCOVER</span>
                <strong>Найти<br />проблему</strong>
                <div className="mini-chart"><i /><i /><i /><i /></div>
              </div>
              <div className="visual-card visual-card--prototype">
                <div className="prototype-top"><span /><span /><span /></div>
                <div className="prototype-body"><i /><i /><i /></div>
              </div>
              <div className="visual-card visual-card--ai">
                <span>AI FLOW</span>
                <div className="ai-core">✦</div>
                <small>idea → interface</small>
              </div>
              <div className="floating-tag floating-tag--research">RESEARCH <ArrowRight /></div>
              <div className="floating-tag floating-tag--test">TEST 4/4 <MoveUpRight /></div>
              <div className="visual-caption">FROM INSIGHT<br />TO IMPACT <ArrowDownRight /></div>
            </div>
          </Reveal>
        </div>
        <div className="hero-marquee" aria-hidden="true">
          <div>PRODUCT THINKING ✦ AI WORKFLOW ✦ UX RESEARCH ✦ VISUAL SYSTEMS ✦ PRODUCT THINKING ✦ AI WORKFLOW ✦ UX RESEARCH ✦</div>
        </div>
      </section>
    </main>
  )
}
