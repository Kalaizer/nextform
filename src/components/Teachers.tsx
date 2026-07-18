import { Quote } from 'lucide-react'
import { teachers } from '../data'
import { Reveal } from './Reveal'

export function Teachers() {
  return (
    <section className="teachers section" id="teachers">
      <div className="shell">
        <Reveal className="section-heading section-heading--center section-heading--light">
          <p className="section-kicker">Рядом на каждом этапе</p>
          <h2>Практики, которые<br />умеют объяснять</h2>
        </Reveal>
        <div className="teachers-grid">
          {teachers.map((teacher, index) => (
            <Reveal className="teacher-card" key={teacher.name} delay={index * 80}>
              <div className={`teacher-avatar teacher-avatar--${teacher.color}`} aria-label={`Стилизованный аватар: ${teacher.name}`} role="img">
                <div className="avatar-grid" />
                <div className="avatar-head"><i /><i /></div>
                <span>{teacher.initials}</span>
              </div>
              <div className="teacher-info">
                <div><span>{teacher.role}</span><small>{teacher.experience}</small></div>
                <h3>{teacher.name}</h3>
                <blockquote><Quote aria-hidden="true" />{teacher.quote}</blockquote>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
