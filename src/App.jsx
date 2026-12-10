
import { useEffect, useRef, useState } from 'react'
import './App.css'

const services = [
  {
    name: 'Косметический ремонт',
    price: 4500,
    description: 'Обновление интерьера без сложной перепланировки',
    works: ['Подготовка поверхностей', 'Покраска и обои', 'Обновление напольных покрытий'],
  },
  {
    name: 'Капитальный ремонт',
    price: 8500,
    description: 'Комплексное обновление квартиры и инженерных систем',
    works: ['Демонтаж и подготовка', 'Электрика и сантехника', 'Комплексная отделка'],
  },
  {
    name: 'Ремонт под ключ',
    price: 12000,
    description: 'От черновой отделки до готового интерьера',
    works: ['Черновые работы', 'Чистовая отделка', 'Финальная подготовка помещения'],
  },
]

const extraServices = [
  {
    number: '01',
    icon: '⌖',
    tag: 'ПОПУЛЯРНОЕ',
    title: 'Выезд на замер',
    description: 'Осмотр квартиры, замеры помещений и предварительная оценка стоимости ремонта.',
    price: '1 000 ₽',
    note: 'Демонстрационная цена',
  },
  {
    number: '02',
    icon: '✳',
    tag: 'ПРОЕКТИРОВАНИЕ',
    title: 'Дизайн-проект',
    description: 'Планировка, подбор материалов, цветовых решений и визуализация будущего интерьера.',
    price: 'По запросу',
    note: 'Стоимость зависит от площади',
  },
  {
    number: '03',
    icon: '▧',
    tag: 'ПОДГОТОВКА',
    title: 'Черновая отделка',
    description: 'Подготовка стен, пола и потолка. Штукатурка, стяжка и другие подготовительные работы.',
    price: 'По запросу',
    note: 'Расчёт после осмотра',
  },
  {
    number: '04',
    icon: '⌂',
    tag: 'ФИНИШНЫЙ ЭТАП',
    title: 'Чистовая отделка',
    description: 'Покраска, обои, укладка напольных покрытий, установка плинтусов и завершающие работы.',
    price: 'По запросу',
    note: 'Расчёт по объёму работ',
  },
]

const portfolio = [
  {
    number: '01',
    title: 'Современная гостиная',
    type: 'ДИЗАЙН И ОТДЕЛКА',
    area: 'МЕСТО ДЛЯ ПЛОЩАДИ',
    art: 'portfolio-art-one',
  },
  {
    number: '02',
    title: 'Кухня в современном стиле',
    type: 'КОМПЛЕКСНЫЙ РЕМОНТ',
    area: 'МЕСТО ДЛЯ ПЛОЩАДИ',
    art: 'portfolio-art-two',
  },
  {
    number: '03',
    title: 'Спальня в минимализме',
    type: 'ЧИСТОВАЯ ОТДЕЛКА',
    area: 'МЕСТО ДЛЯ ПЛОЩАДИ',
    art: 'portfolio-art-three',
  },
]

function formatPhone(value) {
  let digits = value.replace(/\D/g, '')

  if (!digits) return ''

  if (digits[0] === '8') digits = `7${digits.slice(1)}`
  if (digits[0] !== '7') digits = `7${digits}`

  digits = digits.slice(0, 11)

  let result = '+7'

  if (digits.length > 1) result += ` (${digits.slice(1, 4)}`
  if (digits.length >= 4) result += ')'
  if (digits.length > 4) result += ` ${digits.slice(4, 7)}`
  if (digits.length > 7) result += `-${digits.slice(7, 9)}`
  if (digits.length > 9) result += `-${digits.slice(9, 11)}`

  return result
}

function App() {
  const [area, setArea] = useState(50)
  const [service, setService] = useState(1)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const carouselRef = useRef(null)
  const [carouselPosition, setCarouselPosition] = useState(0)
  const [carouselMax, setCarouselMax] = useState(0)

  const total = area * services[service].price
  const formattedTotal = total.toLocaleString('ru-RU')

  function updateCarousel() {
    const element = carouselRef.current
    if (!element) return

    const max = element.scrollWidth - element.clientWidth
    setCarouselMax(Math.max(0, max))
    setCarouselPosition(element.scrollLeft)
  }

  useEffect(() => {
    updateCarousel()

    const element = carouselRef.current
    if (!element) return

    const observer = new ResizeObserver(updateCarousel)
    observer.observe(element)

    window.addEventListener('resize', updateCarousel)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateCarousel)
    }
  }, [])

  function scrollCarousel(direction) {
    const element = carouselRef.current
    if (!element) return

    element.scrollBy({
      left: direction * element.clientWidth * 0.85,
      behavior: 'smooth',
    })
  }

  function scrollToForm() {
    document.querySelector('#contacts')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (status === 'sending' || status === 'success' || status === 'partial') {
      return
    }

    setStatus('sending')
    setStatusMessage('')

    const formData = new FormData(event.currentTarget)

    formData.set('Тип ремонта', services[service].name)
    formData.set('Площадь квартиры', `${area} м²`)
    formData.set(
      'Цена за м²',
      `${services[service].price.toLocaleString('ru-RU')} ₽`
    )
    formData.set('Предварительная стоимость', `${formattedTotal} ₽`)
    formData.set('_subject', 'Новая заявка с сайта РЕМОНТПРО')

    const requestData = {
      name,
      phone,
      service: services[service].name,
      area,
      price: `${formattedTotal} ₽`,
    }

    const [formspreeResult, telegramResult, sheetsResult] =
      await Promise.allSettled([
        fetch('https://formspree.io/f/mjyrkjjp', {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json',
          },
        }),

        fetch('/api/telegram', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestData),
        }),

        fetch('/api/sheets', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestData),
        }),
      ])

    const formspreeOk =
      formspreeResult.status === 'fulfilled' &&
      formspreeResult.value.ok

    const telegramOk =
      telegramResult.status === 'fulfilled' &&
      telegramResult.value.ok

    const sheetsOk =
      sheetsResult.status === 'fulfilled' &&
      sheetsResult.value.ok

    const failedChannels = []

    if (!formspreeOk) failedChannels.push('почта')
    if (!telegramOk) failedChannels.push('Telegram')
    if (!sheetsOk) failedChannels.push('Google Sheets CRM')

    const successfulCount = [formspreeOk, telegramOk, sheetsOk]
      .filter(Boolean).length

    if (successfulCount === 3) {
      setStatus('success')
      setName('')
      setPhone('')
      setConsent(false)
      return
    }

    if (successfulCount > 0) {
      setStatus('partial')
      setStatusMessage(
        `Заявка доставлена не во все системы. Не сработали: ${failedChannels.join(', ')}.`
      )
      return
    }

    setStatus('error')
    setStatusMessage(
      'Не удалось отправить заявку ни в одну систему. Проверьте соединение и попробуйте ещё раз.'
    )
  }

  function resetForm() {
    setStatus('idle')
    setStatusMessage('')
    setName('')
    setPhone('')
    setConsent(false)
  }

  return (
    <div className="site">
      <header className="header">
        <a href="#" className="logo" aria-label="РЕМОНТПРО — главная">
          <span className="logo-mark">Р</span>
          <span>РЕМОНТ<span className="logo-light">ПРО</span></span>
        </a>

        <nav className="nav">
          <a href="#services">Услуги</a>
          <a href="#calculator">Стоимость</a>
          <a href="#portfolio">Портфолио</a>
          <a href="#extra-services">Дополнительно</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <a className="header-phone" href="tel:+73842000000">
          +7 (3842) 00-00-00
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              РЕМОНТ КВАРТИР В КЕМЕРОВО
            </div>

            <h1>
              Ремонт квартир
              <br />
              под ключ за <span>45 дней</span>
              <br />
              с фиксированной сметой
            </h1>

            <p className="hero-description">
              Берём на себя все этапы ремонта — от подготовки
              помещения до финальной уборки. Вы знаете стоимость
              и сроки ещё до начала работ.
            </p>

            <div className="hero-actions">
              <a href="#calculator" className="button button-primary">
                Рассчитать мой ремонт <span>↗</span>
              </a>
              <a href="#services" className="button button-outline">
                Наши услуги
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>45</strong>
                <span>дней на ремонт*</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>прозрачная смета</span>
              </div>
              <div>
                <strong>1</strong>
                <span>ответственный подрядчик</span>
              </div>
            </div>

            <p className="fine-print">
              *Срок зависит от площади и объёма работ. Условия фиксируются в договоре.
            </p>
          </div>

          <div className="hero-visual">
            <div className="visual-tag">ПРОДУМАННЫЙ РЕМОНТ</div>

            <div className="visual-room">
              <div className="room-window"><span /></div>
              <div className="room-wall" />
              <div className="room-sofa">
                <div className="sofa-back" />
                <div className="sofa-seat" />
                <div className="sofa-leg left" />
                <div className="sofa-leg right" />
              </div>
              <div className="room-table" />
              <div className="room-plant">
                <i /><i /><i /><i /><b />
              </div>
              <div className="room-lamp"><i /><b /></div>
              <div className="room-floor" />
            </div>

            <div className="visual-caption">
              <span>01 / ПОДХОД К РАБОТЕ</span>
              <strong>Комфорт начинается с качества</strong>
            </div>
          </div>
        </section>

        <section className="benefits">
          <div>
            <span>01</span>
            <strong>Фиксированная смета</strong>
            <small>Без неожиданных доплат</small>
          </div>
          <div>
            <span>02</span>
            <strong>Договор и сроки</strong>
            <small>Все условия на бумаге</small>
          </div>
          <div>
            <span>03</span>
            <strong>Контроль качества</strong>
            <small>Проверка каждого этапа</small>
          </div>
          <div>
            <span>04</span>
            <strong>Один подрядчик</strong>
            <small>От начала до результата</small>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <div>
              <div className="eyebrow">ЧТО МЫ ДЕЛАЕМ</div>
              <h2>Ремонт под ваши задачи</h2>
            </div>
            <p>
              Подберём формат работ под состояние квартиры,
              ваши пожелания и бюджет.
            </p>
          </div>

          <div className="service-grid">
            {services.map((item, index) => (
              <article className="service-card" key={item.name}>
                <span className="service-number">0{index + 1}</span>
                <div className="service-icon">{['⌂', '▧', '✳'][index]}</div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <ul className="service-works">
                  {item.works.map((work) => (
                    <li key={work}>{work}</li>
                  ))}
                </ul>

                <div className="service-price">
                  от {item.price.toLocaleString('ru-RU')} ₽
                  <small>/ м²</small>
                </div>

                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setService(index)
                    document.querySelector('#calculator')?.scrollIntoView({
                      behavior: 'smooth',
                    })
                  }}
                >
                  Рассчитать стоимость ↗
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="calculator-section" id="calculator">
          <div className="calculator-info">
            <div className="eyebrow">ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ</div>
            <h2>Узнайте стоимость вашего ремонта</h2>
            <p>
              Выберите тип ремонта и укажите площадь квартиры.
              Калькулятор покажет ориентировочную стоимость работ.
            </p>
            <div className="calculator-note">
              Итоговая смета рассчитывается после осмотра объекта
              и согласования объёма работ.
            </div>
          </div>

          <div className="calculator">
            <label htmlFor="service">Тип ремонта</label>
            <select
              id="service"
              value={service}
              onChange={(event) => setService(Number(event.target.value))}
            >
              {services.map((item, index) => (
                <option value={index} key={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <div className="area-label">
              <label htmlFor="area">Площадь квартиры</label>
              <strong>{area} м²</strong>
            </div>

            <input
              id="area"
              type="range"
              min="20"
              max="150"
              value={area}
              onChange={(event) => setArea(Number(event.target.value))}
            />

            <div className="range-values">
              <span>20 м²</span>
              <span>150 м²</span>
            </div>

            <div className="total">
              <span>Предварительная стоимость</span>
              <strong>{formattedTotal} ₽</strong>
              <small>Без учёта индивидуальных особенностей объекта</small>
            </div>

            <button
              type="button"
              className="button button-primary full-button"
              onClick={scrollToForm}
            >
              Получить точную смету ↗
            </button>

            <p className="calculator-hint">
              Ваш расчёт автоматически прикрепится к заявке.
            </p>
          </div>
        </section>

        <section className="section portfolio" id="portfolio">
          <div className="section-heading">
            <div>
              <div className="eyebrow">ПРИМЕРЫ РАБОТ</div>
              <h2>Пространство для новых идей</h2>
            </div>
            <p>
              Здесь будут представлены фотографии реализованных
              проектов и результаты ремонта.
            </p>
          </div>

          <div className="portfolio-grid">
            {portfolio.map((item) => (
              <article className="portfolio-card" key={item.number}>
                <div className={`portfolio-art ${item.art}`}>
                  <div className="portfolio-art-window" />
                  <div className="portfolio-art-sofa" />
                  <div className="portfolio-art-floor" />
                  <span className="portfolio-placeholder">
                    МЕСТО ДЛЯ РЕАЛЬНОГО ФОТО
                  </span>
                </div>

                <div className="portfolio-meta">
                  <span>{item.number} / {item.type}</span>
                  <span>{item.area}</span>
                </div>

                <h3>{item.title}</h3>
                <p>Демонстрационный макет карточки проекта.</p>
              </article>
            ))}
          </div>

          <p className="portfolio-warning">
            Внимание: изображения здесь являются декоративными макетами,
            а не фотографиями выполненных объектов. Перед коммерческим запуском
            замените их реальными работами компании.
          </p>
        </section>

        <section className="extra-services-section" id="extra-services">
          <div className="payment-heading">
            <div>
              <div className="eyebrow">ДОПОЛНИТЕЛЬНЫЕ УСЛУГИ</div>
              <h2>Больше возможностей для вашего ремонта</h2>
            </div>
            <p>
              Выберите услугу, которая поможет подготовить
              квартиру к ремонту.
            </p>
          </div>

          <div
            className="payment-carousel"
            ref={carouselRef}
            onScroll={updateCarousel}
          >
            {extraServices.map((item) => (
              <article className="payment-card" key={item.number}>
                <div className="payment-card-top">
                  <span className="payment-number">{item.number} / 04</span>
                  <span className="payment-icon">{item.icon}</span>
                </div>

                <div className="payment-tag">{item.tag}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="payment-card-bottom">
                  <strong>{item.price}</strong>
                  <small>{item.note}</small>
                  <button
                    type="button"
                    className="button button-primary full-button"
                    onClick={scrollToForm}
                  >
                    Оставить заявку ↗
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="carousel-footer">
            <div className="carousel-progress">
              <div
                className="carousel-progress-fill"
                style={{
                  width: `${carouselMax === 0
                    ? 100
                    : Math.min(100, (carouselPosition / carouselMax) * 100)}%`,
                }}
              />
            </div>

            <span className="carousel-hint">Листайте услуги</span>

            <div className="payment-carousel-controls">
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Предыдущая услуга"
                disabled={carouselPosition <= 2}
                onClick={() => scrollCarousel(-1)}
              >
                ←
              </button>
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Следующая услуга"
                disabled={carouselPosition >= carouselMax - 2}
                onClick={() => scrollCarousel(1)}
              >
                →
              </button>
            </div>
          </div>
        </section>

        <section className="section reviews" id="reviews">
          <div className="section-heading">
            <div>
              <div className="eyebrow">ОТЗЫВЫ</div>
              <h2>Что говорят клиенты</h2>
            </div>
            <p>
              Доверие строится на качестве работы и открытом общении.
            </p>
          </div>

          <div className="review-grid">
            {[
              {
                name: 'Александр',
                text: 'Работу выполнили аккуратно. Смета была понятной, сроки соблюдены.',
                detail: 'Квартира 54 м²',
              },
              {
                name: 'Екатерина',
                text: 'Понравилось, что все этапы согласовывали заранее. Результатом довольны.',
                detail: 'Квартира 42 м²',
              },
              {
                name: 'Дмитрий',
                text: 'Хорошая организация работы. Помогли с материалами и решением вопросов.',
                detail: 'Квартира 68 м²',
              },
            ].map((review, index) => (
              <article className="review-card" key={review.name}>
                <div className="stars">★★★★★</div>
                <p>«{review.text}»</p>
                <div className="review-author">
                  <div className="avatar">{review.name[0]}</div>
                  <div>
                    <strong>{review.name}</strong>
                    <small>{review.detail}</small>
                  </div>
                  <span>0{index + 1}</span>
                </div>
              </article>
            ))}
          </div>

          <p className="demo-warning">
            Демонстрационные отзывы. Замените их реальными отзывами
            клиентов или удалите этот блок перед коммерческим запуском.
          </p>
        </section>

        <section className="contact-section" id="contacts">
          <div className="contact-info">
            <div className="eyebrow">ОБСУДИМ ВАШ ПРОЕКТ</div>
            <h2>Начнём с бесплатной консультации</h2>
            <p>
              Оставьте контакты — обсудим задачу, ответим
              на вопросы и договоримся о следующем шаге.
            </p>

            <div className="contact-detail">
              <span>⌖</span> Кемерово и ближайшие районы
            </div>
            <div className="contact-detail">
              <span>☎</span> +7 (3842) 00-00-00
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {status === 'success' || status === 'partial' ? (
              <div className="form-success">
                <div className="success-icon">
                  {status === 'success' ? '✓' : '!'}
                </div>

                <h3>
                  {status === 'success'
                    ? 'Заявка отправлена!'
                    : 'Заявка отправлена частично'}
                </h3>

                <p>
                  {status === 'success'
                    ? 'Заявка принята: почта, Telegram и CRM получили данные.'
                    : statusMessage}
                </p>

                <button
                  type="button"
                  className="button button-outline full-button"
                  onClick={resetForm}
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <>
                <h3>Оставить заявку</h3>
                <p>Перезвоним и ответим на ваши вопросы.</p>

                <label htmlFor="name">Ваше имя</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Например, Александр"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  maxLength={80}
                  required
                />

                <label htmlFor="phone">Номер телефона</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={phone}
                  onChange={(event) => setPhone(formatPhone(event.target.value))}
                  autoComplete="tel"
                  inputMode="tel"
                  required
                />

                <input
                  type="hidden"
                  name="Тип ремонта"
                  value={services[service].name}
                />
                <input
                  type="hidden"
                  name="Площадь квартиры"
                  value={`${area} м²`}
                />
                <input
                  type="hidden"
                  name="Цена за м²"
                  value={`${services[service].price} ₽`}
                />
                <input
                  type="hidden"
                  name="Предварительная стоимость"
                  value={`${formattedTotal} ₽`}
                />

                <label className="consent-label">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    required
                  />
                  <span>
                    Я согласен(на) на обработку персональных данных
                    в соответствии с политикой конфиденциальности.
                  </span>
                </label>

                <button
                  type="submit"
                  className="button button-primary full-button"
                  disabled={status === 'sending' || !consent}
                >
                  {status === 'sending' ? 'Отправляем...' : 'Отправить заявку ↗'}
                </button>

                {status === 'error' && (
                  <p className="form-error" role="alert">
                    {statusMessage}
                  </p>
                )}

                <small className="form-legal-note">
                  Перед реальным запуском добавьте ссылку на опубликованную
                  политику конфиденциальности и проверьте текст согласия.
                </small>
              </>
            )}
          </form>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="logo">
          <span className="logo-mark">Р</span>
          <span>РЕМОНТ<span className="logo-light">ПРО</span></span>
        </a>
        <span>© 2026 Ремонт квартир в Кемерово</span>
        <a href="#contacts">Связаться с нами ↑</a>
      </footer>
    </div>
  )
}

export default App
