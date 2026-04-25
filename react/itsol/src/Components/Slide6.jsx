function Slide6() {
  return (
    <div className="main-container cont4">
      {/* ПК-версия */}
      <div className="background-wrapper pc-slide6">

        {/* ФОН - БЕЗ ВИДЕО */}
        <div className="frame-background6"></div>

        <div className="slide6-content">

          {/* ЗАГОЛОВОК */}
          <div className="slide6-header">
            <div className="groupitems6">
                <h2 className="slide6-title">НАША КОМАНДА</h2>
                <p className="slide6-subtitle">
                От небольших задач до долгосрочных проектов
                </p>
            </div>
            <img src="/images/arrow2.svg" alt="arrow" />
          </div>

          {/* СЕТКА */}
          <div className="slide6-grid">

            {/* КОЛОНКА 1 */}
            <div className="slide6-col">
              <div className="slide6-card slide6-card-light">
                <span className="slide6-num">01</span>
                <p>Менеджмент<br />и управление проектами</p>
              </div>

              <div className="slide6-card slide6-card-dark">
                <span className="slide6-num">03</span>
                <p>Знание бизнеса<br />в разных отраслях</p>
              </div>
            </div>

            {/* КОЛОНКА 2 */}
            <div className="slide6-col">
              <div className="slide6-card slide6-card-dark">
                <span className="slide6-num">02</span>
                <p>
                  Компетенции аналитиков,<br />
                  разработчиков, консультантов
                </p>
              </div>

              <div className="slide6-card slide6-card-light">
                <span className="slide6-num">04</span>
                <p>Построение<br />сервисности в IT</p>
              </div>
            </div>

            {/* КОЛОНКА 3 — ВИДЕО */}
            <div className="slide6-image-wrapper">
              <video 
                autoPlay
                muted
                playsInline
                loop={false}
                onEnded={(e) => e.target.pause()}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 'min(1.625rem, 2vw)'
                }}
              >
                <source src="/images/1836.mp4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>

          </div>

          {/* НИЖНИЙ АКЦЕНТ */}
          <p className="slide6-bottom-accent">
            Опыт работы с проектами разного масштаба
          </p>

        </div>
      </div>

      {/* Мобильная версия */}
      <div className="background-wrapper mobile-slide6">

        {/* ФОН - БЕЗ ВИДЕО */}
        <div className="frame-background6"></div>

        <div className="mob-slide6-content">

          {/* ЗАГОЛОВОК */}
          <div className="mob-slide6-header">
            <div className="mob-groupitems6">
                <h2 className="mob-slide6-title">НАША КОМАНДА</h2>
                <p className="mob-slide6-subtitle">
                От небольших задач до долгосрочных проектов
                </p>
            </div>
          </div>

          {/* ВИДЕО */}
          <div className="mob-slide6-image-wrapper">
            <video 
              autoPlay
              muted
              playsInline
              loop={false}
              onEnded={(e) => e.target.pause()}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '20px'
              }}
            >
              <source src="/images/1836.mp4" type="video/mp4" />
              Ваш браузер не поддерживает видео.
            </video>
          </div>

          {/* КАРТОЧКИ */}
          <div className="mob-slide6-cards">

            <div className="mob-slide6-card mob-slide6-card-light">
              <span className="mob-slide6-num">01</span>
              <p>Менеджмент и управление проектами</p>
            </div>

            <div className="mob-slide6-card mob-slide6-card-dark">
              <span className="mob-slide6-num">02</span>
              <p>
                Компетенции аналитиков, разработчиков, консультантов
              </p>
            </div>

            <div className="mob-slide6-card mob-slide6-card-light">
              <span className="mob-slide6-num">03</span>
              <p>Знание бизнеса в разных отраслях</p>
            </div>

            <div className="mob-slide6-card mob-slide6-card-dark">
              <span className="mob-slide6-num">04</span>
              <p>Построение сервисности в IT</p>
            </div>

          </div>

          {/* НИЖНИЙ АКЦЕНТ */}
          <p className="mob-slide6-bottom-accent">
            Опыт работы с проектами разного масштаба
          </p>

        </div>
      </div>
    </div>
  );
}

export default Slide6;