import { ArrowUpRight, Heart, MapPin, MoreHorizontal, Sparkles, WalletCards } from 'lucide-react'
import { projects } from '../data'
import { Reveal } from './Reveal'

function ProjectArtwork({ type }: { type: number }) {
  if (type === 0) {
    return (
      <div className="art art-finance">
        <div className="phone-mock phone-mock--finance">
          <div className="phone-header"><span>Balance</span><MoreHorizontal /></div>
          <strong>184 200 ₽</strong>
          <div className="finance-chart"><i /><i /><i /><i /><i /><i /></div>
          <div className="finance-cards"><span><WalletCards /> Travel</span><b>+12%</b></div>
        </div>
        <span className="art-label">SMART BUDGET</span>
      </div>
    )
  }
  if (type === 1) {
    return (
      <div className="art art-travel">
        <div className="travel-sun" />
        <div className="travel-route"><i /><i /><i /></div>
        <div className="travel-card"><MapPin /><span><b>Lisbon</b><small>4 nights · Sep 12</small></span></div>
        <span className="travel-code">38°43′N<br />9°08′W</span>
      </div>
    )
  }
  if (type === 2) {
    return (
      <div className="art art-health">
        <div className="mood-orb"><Heart fill="currentColor" /></div>
        <div className="mood-card"><small>Today</small><b>How do you feel?</b><div>calm <i /> focused <i /> tired</div></div>
        <span className="wave wave--one" /><span className="wave wave--two" />
      </div>
    )
  }
  return (
    <div className="art art-ai">
      <div className="ai-spark"><Sparkles /></div>
      <div className="prompt-card"><span>Turn idea into</span><b>CONTENT PLAN<span className="cursor" /></b></div>
      <div className="ai-chip ai-chip--one">12 ideas</div><div className="ai-chip ai-chip--two">3 formats</div>
    </div>
  )
}

export function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="shell">
        <Reveal className="section-heading section-heading--split projects-heading">
          <div>
            <span className="section-index">[04]</span>
            <p className="section-kicker">Работы студентов</p>
          </div>
          <h2>Не учебные экраны.<br /><span>Продукты с идеей.</span></h2>
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal className={`project-card ${index % 2 ? 'project-card--offset' : ''}`} key={project.title} delay={index * 70}>
              <div className={`project-cover ${project.className}`}>
                <ProjectArtwork type={index} />
                <span className="project-type">{project.type}</span>
                <span className="project-open" aria-hidden="true"><ArrowUpRight /></span>
              </div>
              <div className="project-meta">
                <div><h3>{project.title}</h3><span>{project.student}</span></div>
                <p>{project.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
