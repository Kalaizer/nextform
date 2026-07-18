import { Check, MoveRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './Reveal'

const tariffs = [
  {
    name: 'Самостоятельный',
    description: 'Для тех, кто умеет держать темп сам',
    price: 79000,
    features: ['Все учебные материалы', 'Практические задания', 'Доступ к сообществу'],
    recommended: false,
  },
  {
    name: 'С наставником',
    description: 'Для быстрого роста с личной поддержкой',
    price: 119000,
    features: ['Всё из самостоятельного тарифа', 'Личный наставник', 'Еженедельная обратная связь', 'Карьерные консультации'],
    recommended: true,
  },
]

const formatPrice = (price: number) => new Intl.NumberFormat('ru-RU').format(price)

export function Pricing() {
  const [installment, setInstallment] = useState(false)

  return (
    <section className="pricing section" id="pricing">
      <div className="shell">
        <Reveal className="pricing-top">
          <div>
            <span className="section-index">[06]</span>
            <p className="section-kicker">Стоимость</p>
            <h2>Выбери свой<br /><span>темп роста</span></h2>
          </div>
          <div className="payment-toggle" role="group" aria-label="Способ оплаты">
            <button type="button" className={!installment ? 'active' : ''} aria-pressed={!installment} onClick={() => setInstallment(false)}>Полная оплата</button>
            <button type="button" className={installment ? 'active' : ''} aria-pressed={installment} onClick={() => setInstallment(true)}>Рассрочка</button>
          </div>
        </Reveal>
        <div className="pricing-grid">
          {tariffs.map((tariff, index) => {
            const monthly = Math.ceil(tariff.price / 12)
            return (
              <Reveal className={`price-card ${tariff.recommended ? 'price-card--featured' : ''}`} key={tariff.name} delay={index * 100}>
                {tariff.recommended && <div className="recommended-label"><Sparkles /> Рекомендуем</div>}
                <div className="price-head"><span>0{index + 1}</span><p>{tariff.description}</p></div>
                <h3>{tariff.name}</h3>
                <div className="price-value">
                  <strong>{formatPrice(installment ? monthly : tariff.price)} ₽</strong>
                  <span>{installment ? 'в месяц · 12 месяцев' : 'одним платежом'}</span>
                </div>
                <ul>{tariff.features.map((feature) => <li key={feature}><Check aria-hidden="true" /> {feature}</li>)}</ul>
                <a className={`button button--wide ${tariff.recommended ? 'button--accent' : 'button--outline'}`} href="#apply">Выбрать тариф <MoveRight /></a>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="pricing-note">Без скрытых платежей · Возврат в течение 14 дней · Доступ к материалам навсегда</Reveal>
      </div>
    </section>
  )
}
