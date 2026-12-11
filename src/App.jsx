
import { useState } from "react";
import "./App.css";

const services = [
  {
    number: "01",
    title: "Ремонт квартир",
    description:
      "Комплексное обновление пространства — от подготовки помещения до завершающей отделки.",
  },
  {
    number: "02",
    title: "Отделочные работы",
    description:
      "Работы со стенами, полом и потолком с вниманием к деталям и качеству исполнения.",
  },
  {
    number: "03",
    title: "Санузлы и кухни",
    description:
      "Обновление функциональных помещений с продуманной организацией пространства.",
  },
];

const stages = [
  [
    "01",
    "Обсуждаем ваш проект",
    "Вы рассказываете о своих пожеланиях, а мы помогаем определить объём работ и понять, с чего начать.",
  ],
  [
    "02",
    "Осмотр объекта",
    "Знакомимся с помещением, оцениваем его особенности и определяем объём предстоящих работ.",
  ],
  [
    "03",
    "Планирование ремонта",
    "Обсуждаем состав работ, детали проекта и согласовываем дальнейшие условия сотрудничества.",
  ],
  [
    "04",
    "Реализация проекта",
    "Приступаем к выполнению согласованных работ и воплощаем ваши идеи в готовое пространство.",
  ],
];

function App() {
  const [formSent, setFormSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formLoading) return;

    setFormLoading(true);
    setFormError("");

    const formData = new FormData(event.currentTarget);

    const data = {
      name: formData.get("name")?.trim(),
      phone: formData.get("phone")?.trim(),
      service: formData.get("service"),
      area: formData.get("area") || "",
      price: "",
    };

    try {
      const response = await fetch("/api/sheets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Не удалось отправить заявку"
        );
      }

      setFormSent(true);
    } catch (error) {
      setFormError(
        error.message || "Ошибка отправки. Попробуйте ещё раз."
      );
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="site">
      <header className="header">
        <div className="container header-inner">
          <a className="logo" href="#home" onClick={closeMenu}>
            <span className="logo-mark">Р</span>
            <span>
              <strong>РЕМОНТ</strong>
              <small>ПОД КЛЮЧ</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Открыть меню"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
            <a href="#services" onClick={closeMenu}>Услуги</a>
            <a href="#about" onClick={closeMenu}>О подходе</a>
            <a href="#portfolio" onClick={closeMenu}>Примеры интерьеров</a>
            <a href="#stages" onClick={closeMenu}>Этапы работы</a>
          </nav>

          <a className="button button-outline header-button" href="#request">
            Обсудить проект
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-inner">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                РЕМОНТ И ОТДЕЛКА ПОМЕЩЕНИЙ
              </div>

              <h1>
                Пространство
                <br />
                <span>для жизни</span>
              </h1>

              <p className="hero-subtitle">
                От идеи до готового интерьера
              </p>

              <p className="hero-description">
                Помогаем преобразить пространство и воплотить ваши
                представления об уютном и функциональном интерьере.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#request">
                  Обсудить ремонт <span>↗</span>
                </a>
                <a className="text-link" href="#services">
                  Наши услуги <span>↓</span>
                </a>
              </div>

              <div className="hero-location">
                <span className="location-dot" />
                Работаем в Кемерово
              </div>
            </div>

            <div className="hero-visual">
              <img
                src="/hero-demo.jpg"
                alt="Современный интерьер — пример оформления пространства"
              />
              <div className="hero-image-caption">
                <span>ПРОСТРАНСТВО</span>
                <strong>С характером</strong>
              </div>
              <div className="hero-side-note">
                INTERIOR & RENOVATION
              </div>
            </div>
          </div>

          <div className="hero-bottom-line">
            <span>ПРОДУМАННЫЙ ПОДХОД</span>
            <span>ВНИМАНИЕ К ДЕТАЛЯМ</span>
            <span>КОМФОРТ В КАЖДОМ МЕТРЕ</span>
          </div>
        </section>

        <section className="advantages">
          <div className="container advantages-grid">
            <article className="advantage-card">
              <span className="advantage-number">01</span>
              <h3>Индивидуальный подход</h3>
              <p>Учитываем задачи и пожелания владельца помещения.</p>
            </article>

            <article className="advantage-card">
              <span className="advantage-number">02</span>
              <h3>Продуманная организация</h3>
              <p>Последовательно разбираем задачи и этапы ремонта.</p>
            </article>

            <article className="advantage-card">
              <span className="advantage-number">03</span>
              <h3>Внимание к деталям</h3>
              <p>Стараемся учитывать не только внешний вид, но и удобство.</p>
            </article>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  ЧТО МЫ ПРЕДЛАГАЕМ
                </div>
                <h2>Услуги</h2>
              </div>

              <p>
                Основные направления работ. Состав и объём услуг
                обсуждаются индивидуально.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <div className="service-card-bottom">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#request" className="card-link">
                      Обсудить задачу <span>↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <img
                src="/about-demo.jpg"
                alt="Пример современного оформления интерьера"
              />
              <span className="about-image-label">
                INTERIOR CONCEPT
              </span>
            </div>

            <div className="about-content">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                НАШ ПОДХОД
              </div>

              <h2>
                Ремонт начинается
                <br />
                <span>с понимания</span>
              </h2>

              <p>
                У каждого пространства своя задача. Для кого-то важна
                функциональность, для кого-то — атмосфера и эстетика.
                Поэтому важно сначала разобраться в ваших ожиданиях,
                а затем переходить к реализации.
              </p>

              <a className="button button-primary" href="#request">
                Обсудить ваш проект <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section portfolio-section" id="portfolio">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  ВИЗУАЛЬНОЕ НАПРАВЛЕНИЕ
                </div>
                <h2>Примеры интерьеров</h2>
              </div>

              <p>
                Иллюстрации для демонстрации возможного стиля оформления.
                Это не фотографии выполненных компанией объектов.
              </p>
            </div>

            <div className="portfolio-grid">
              <article className="portfolio-card portfolio-card-large">
                <img
                  src="/images/portfolio-01.webp"
                  alt="Пример современного интерьера гостиной"
                />
                <div className="portfolio-caption">
                  <span>01 / LIVING SPACE</span>
                  <strong>Гостиная</strong>
                </div>
              </article>

              <article className="portfolio-card">
                <img
                  src="/images/portfolio-02.webp"
                  alt="Пример современного оформления интерьера"
                />
                <div className="portfolio-caption">
                  <span>02 / INTERIOR</span>
                  <strong>Современное пространство</strong>
                </div>
              </article>
            </div>

            <p className="portfolio-disclaimer">
              Изображения представлены как визуальные примеры, а не как
              подтверждённое портфолио компании.
            </p>
          </div>
        </section>

        <section className="calculator-section">
          <div className="container calculator-inner">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                ПЕРВЫЙ ШАГ
              </div>

              <h2>Расскажите о своей задаче</h2>

              <p>
                Опишите помещение и пожелания. Обсудим возможный формат
                сотрудничества и дальнейшие шаги.
              </p>
            </div>

            <a className="button button-light" href="#request">
              Обсудить проект <span>↗</span>
            </a>
          </div>
        </section>

        <section className="section stages-section" id="stages">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  ПОНЯТНЫЙ ПРОЦЕСС
                </div>
                <h2>Этапы работы</h2>
              </div>

              <p>
                Последовательность взаимодействия — от первого обращения
                до выполнения согласованных работ.
              </p>
            </div>

            <div className="stages-list">
              {stages.map(([number, title, description]) => (
                <article className="stage-item" key={number}>
                  <span className="stage-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="stage-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="request-section" id="request">
          <div className="container request-grid">
            <div className="request-content">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                СВЯЖИТЕСЬ С НАМИ
              </div>

              <h2>
                Давайте обсудим
                <br />
                <span>ваш ремонт</span>
              </h2>

              <p>
                Оставьте контактные данные и выберите направление работ.
                Мы сможем обсудить вашу задачу.
              </p>

              <div className="request-note">
                <span className="location-dot" />
                Кемерово
              </div>
            </div>

            <div className="request-form-wrap">
              {formSent ? (
                <div className="form-success">
                  <span className="success-icon">✓</span>
                  <h3>Заявка отправлена</h3>
                  <p>
                    Мы получили вашу заявку и скоро свяжемся с вами.
                  </p>
                  <button
                    className="button button-primary"
                    onClick={() => setFormSent(false)}
                    type="button"
                  >
                    Вернуться к форме
                  </button>
                </div>
              ) : (
                <form
                  className="request-form"
                  onSubmit={handleSubmit}
                >
                  <h3>Расскажите о проекте</h3>

                  <label htmlFor="client-name">Ваше имя</label>
                  <input
                    id="client-name"
                    name="name"
                    type="text"
                    placeholder="Как к вам обращаться?"
                    required
                  />

                  <label htmlFor="client-phone">Телефон</label>
                  <input
                    id="client-phone"
                    name="phone"
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    required
                  />

                  <label htmlFor="client-service">
                    Какая услуга вас интересует?
                  </label>
                  <select
                    id="client-service"
                    name="service"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Выберите услугу
                    </option>
                    <option value="Ремонт квартир">
                      Ремонт квартир
                    </option>
                    <option value="Отделочные работы">
                      Отделочные работы
                    </option>
                    <option value="Санузлы и кухни">
                      Санузлы и кухни
                    </option>
                  </select>

                  <label htmlFor="client-area">
                    Площадь помещения, м²
                  </label>
                  <input
                    id="client-area"
                    name="area"
                    type="number"
                    min="1"
                    placeholder="Например, 55"
                  />

                  {formError && (
                    <p className="form-error" role="alert">
                      {formError}
                    </p>
                  )}

                  <button
                    className="button button-primary form-submit"
                    type="submit"
                    disabled={formLoading}
                  >
                    {formLoading
                      ? "Отправляем..."
                      : "Отправить заявку"}
                    {!formLoading && <span>↗</span>}
                  </button>

                  <p className="form-disclaimer">
                    Нажимая кнопку, вы отправляете заявку
                    на предварительное обсуждение ремонта.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="logo footer-logo" href="#home">
            <span className="logo-mark">Р</span>
            <span>
              <strong>РЕМОНТ</strong>
              <small>ПОД КЛЮЧ</small>
            </span>
          </a>

          <p>Ремонт и отделка помещений · Кемерово</p>

          <a href="#home" className="footer-link">
            Наверх ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;

