import { ArrowUpRight } from 'lucide-react'
import { navItems } from '../data'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div><Logo inverse /><p>Школа новой формы<br />продуктового дизайна.</p></div>
          <nav aria-label="Навигация в подвале">
            <span>Страница</span>
            {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="footer-links">
            <span>На связи</span>
            <a href="mailto:hello@nextform.school">hello@nextform.school <ArrowUpRight /></a>
            <a href="https://t.me/" target="_blank" rel="noreferrer">Telegram <ArrowUpRight /></a>
            <a href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance <ArrowUpRight /></a>
          </div>
        </div>
        <div className="privacy-note" id="privacy">
          <strong>Политика конфиденциальности</strong>
          <p>Данные из формы используются только для связи по вопросу обучения и не передаются третьим лицам.</p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NEXTFORM</span>
          <span className="made-by"><i aria-hidden="true">✦</i> Made by <strong>Ivan</strong></span>
          <span>Концепт для портфолио</span>
          <a href="#top">Наверх ↑</a>
        </div>
      </div>
    </footer>
  )
}
