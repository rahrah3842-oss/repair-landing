
import { useState } from 'react';
import './App.css';

const services = [
  {
    title: 'Натяжные потолки',
    description: 'Подберём подходящее решение для квартиры, дома или коммерческого помещения.',
  },
  {
    title: 'Слив воды с потолка',
    description: 'Поможем устранить последствия затопления и восстановить внешний вид потолка.',
  },
  {
    title: 'Ремонт потолков',
    description: 'Диагностика и решение проблем с уже установленными натяжными потолками.',
  },
];

const advantages = [
  'Собственное производство',
  'Более 6 лет опыта',
  'Гарантия на работы и материалы',
  'Профессиональное оборудование',
  'Аккуратная работа и чистота на объекте',
  'Сертифицированные полотна',
];

function formatPhone(value) {
  const digits = value.replace(/\D/g, '');
  let normalized = digits;

  if (digits.startsWith('8')) normalized = '7' + digits.slice(1);
  if (!digits.startsWith('7') && digits.length > 0) normalized = '7' + digits;

  const d = normalized.slice(1, 11);
  let result = '+7';

  if (d.length > 0) result += ' (' + d.slice(0, 3);
  if (d.length >= 3) result += ')';
  if (d.length > 3) result += ' ' + d.slice(3, 6);
  if (d.length > 6) result += '-' + d.slice(6, 8);
  if (d.length > 8) result += '-' + d.slice(8, 10);

  return result;
}

export default function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [service, setService] = useState('Натяжной потолок');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!consent) {
      setStatus('consent');
      return;
    }

    const requestData = {
      name,
      phone,
      service: `${service}${details ? '. Пожелания: ' + details : ''}`,
      area: area ? Number(area) : '',
      price: 'Уточнить после замера',
    };

    setStatus('loading');

    const formData = new FormData();
    formData.append('Имя', name);
    formData.append('Телефон', phone);
    formData.append('Услуга', requestData.service);
    formData.append('Площадь', area || 'Не указана');
    formData.append('Стоимость', 'Уточнить после замера');
    formData.append('_subject', 'Новая заявка с сайта CREDO');

    try {
      const results = await Promise.allSettled([
        fetch('https://formspree.io/f/mjyrkjjp', {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        }),
        fetch('/api/telegram', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestData),
        }),
        fetch('/api/sheets', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestData),
        }),
      ]);

      const formspreeOk =
        results[0].status === 'fulfilled' && results[0].value.ok;
      const telegramOk =
        results[1].status === 'fulfilled' && results[1].value.ok;
      const sheetsOk =
        results[2].status === 'fulfilled' && results[2].value.ok;

      if (formspreeOk || telegramOk || sheetsOk) {
        setStatus('success');
        setName('');
        setPhone('');
        setArea('');
        setDetails('');
        setConsent(false);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <a className="logo" href="#home">
          CREDO<span>.</span>
          <small>НАТЯЖНЫЕ ПОТОЛКИ</small>
        </a>

        <nav className="nav">
          <a href="#services">Услуги</a>
          <a href="#advantages">Преимущества</a>
          <a href="#portfolio">Работы</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <a className="header-phone" href="tel:+79963314266">
          +7 (996) 331-42-66
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">СОБСТВЕННОЕ ПРОИЗВОДСТВО · КЕМЕРОВО</span>
            <h1>
              Натяжные потолки
              <br />
              <span>от мастеров</span>
              <br />
              без посредников
            </h1>
            <p>
              Изготовление и установка натяжных потолков.
              Поможем подобрать решение под ваше помещение и рассчитать стоимость.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#request">
                Рассчитать стоимость
              </a>
              <a className="btn btn-outline" href="tel:+79963314266">
                Позвонить
              </a>
            </div>

            <div className="hero-note">
              <span>Бесплатный замер</span>
              <span>Более 6 лет опыта</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="ceiling-scene">
                <div className="ceiling-light" />
                <div className="ceiling-wall" />
                <div className="ceiling-floor" />
              </div>
              <div className="visual-caption">
                <span>ПРОФЕССИОНАЛЬНЫЙ МОНТАЖ</span>
                <strong>Комфорт начинается с деталей</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="advantages section" id="advantages">
          <div className="section-heading">
            <span className="eyebrow">ПОЧЕМУ CREDO</span>
            <h2>Работаем на результат</h2>
            <p>Практичный подход, качественные материалы и внимание к деталям.</p>
          </div>

          <div className="advantages-grid">
            {advantages.map((item, index) => (
              <div className="advantage-card" key={item}>
                <span className="advantage-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <span className="eyebrow">ЧТО МЫ ДЕЛАЕМ</span>
            <h2>Наши услуги</h2>
            <p>Основные направления работы CREDO.</p>
          </div>

          <div className="services-grid">
            {services.map((item, index) => (
              <article className="service-card" key={item.title}>
                <span className="service-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href="#request">Узнать подробнее ↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio section" id="portfolio">
          <div className="section-heading">
            <span className="eyebrow">ПОРТФОЛИО</span>
            <h2>Результат в деталях</h2>
            <p>
              Здесь будет представлена галерея реальных объектов CREDO.
              Фотографии добавим после согласования с компанией.
            </p>
          </div>

          <div className="portfolio-placeholder">
            <div className="portfolio-placeholder-inner">
              <span>01 / ПОРТФОЛИО CREDO</span>
              <strong>Ваши реальные работы</strong>
              <p>Фотографии завершённых объектов можно разместить здесь.</p>
            </div>
          </div>
        </section>

        <section className="request-section section" id="request">
          <div className="request-info">
            <span className="eyebrow">БЕСПЛАТНЫЙ ЗАМЕР</span>
            <h2>Давайте рассчитаем ваш потолок</h2>
            <p>
              Оставьте контакты и краткую информацию о помещении.
              Специалист свяжется с вами для уточнения деталей.
            </p>
            <div className="request-points">
              <span>01 — Обсудим ваши пожелания</span>
              <span>02 — Согласуем удобное время замера</span>
              <span>03 — Рассчитаем стоимость</span>
            </div>
          </div>

          <form className="request-form" onSubmit={handleSubmit}>
            <h3>Заявка на замер</h3>

            <label>
              Ваше имя
              <input
                type="text"
                placeholder="Как к вам обращаться?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label>
              Номер телефона
              <input
                type="tel"
                placeholder="+7 (___) ___-__-__"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                required
              />
            </label>

            <label>
              Тип услуги
              <select value={service} onChange={(e) => setService(e.target.value)}>
                <option>Натяжной потолок</option>
                <option>Слив воды с потолка</option>
                <option>Ремонт потолка</option>
                <option>Консультация</option>
              </select>
            </label>

            <label>
              Примерная площадь, м²
              <input
                type="number"
                min="1"
                max="1000"
                placeholder="Например, 18"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />
            </label>

            <label>
              Пожелания и детали
              <textarea
                placeholder="Например: матовый потолок, точечное освещение..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows="3"
              />
            </label>

            <label className="consent-label">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>Согласен на обработку персональных данных</span>
            </label>

            {status === 'consent' && (
              <p className="form-error">Необходимо согласие на обработку данных.</p>
            )}
            {status === 'success' && (
              <p className="form-success">
                Заявка отправлена. Специалист свяжется с вами.
              </p>
            )}
            {status === 'error' && (
              <p className="form-error">
                Не удалось отправить заявку. Попробуйте позвонить нам.
              </p>
            )}

            <button
              className="btn btn-primary submit-btn"
              type="submit"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Отправляем...' : 'Отправить заявку'}
            </button>

            <small className="form-footnote">
              Предварительная стоимость уточняется после замера.
            </small>
          </form>
        </section>

        <section className="contacts section" id="contacts">
          <div>
            <span className="eyebrow">СВЯЗАТЬСЯ С НАМИ</span>
            <h2>Обсудим ваш проект?</h2>
            <p>Позвоните или напишите — ответим на вопросы и договоримся о замере.</p>
          </div>

          <div className="contact-details">
            <a href="tel:+79963314266">+7 (996) 331-42-66</a>
            <a href="https://vk.ru/credopotolok" target="_blank" rel="noreferrer">
              ВКонтакте ↗
            </a>
            <a href="https://t.me/Antony_Top" target="_blank" rel="noreferrer">
              Telegram ↗
            </a>
            <span>г. Кемерово, ул. Логовая, 6</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">
          CREDO<span>.</span>
          <small>НАТЯЖНЫЕ ПОТОЛКИ</small>
        </a>
        <span>Демонстрационная версия сайта. Не является официальным сайтом компании.</span>
      </footer>
    </div>
  );
}
