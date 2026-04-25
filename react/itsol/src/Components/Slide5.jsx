function Slide5() {
  return (
    <div className="main-container cont4 cont5">
      {/* ПК-версия */}
      <div className="background-wrapper pc-slide5">

        <div className="frame-background5">
          <video 
            autoPlay
            muted
            playsInline
            loop={false}
            onEnded={(e) => e.target.pause()}
            style={{
              position: 'absolute',
              top: '0',
              left: '0',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(45%)',
              zIndex: '1'
            }}
          >
            <source src="/images/1859.mp4" type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        </div>

        <div className="slide5-content">

          {/* ЛЕВАЯ ЧАСТЬ */}
          <div className="slide5-left">

            <p className="slide5-pretitle">
              Работаем и с короткими, и с многолетними проектами
            </p>

            <h2 className="slide5-title first">
              ПОДБИРАЕМ ФОРМАТ <img class="offw "src="/images/off-w.svg" alt="off-w" /> <br />
            </h2>
            <h2 className="slide5-title">
                ПОД ЗАДАЧИ БИЗНЕСА
            </h2>
            <div className="slide5-cards">

              <div className="slide5-card slide5-card-light">
                <div className="slide5-card-num">01</div>
                <div className="slide5-card-text">
                  Проекты полного цикла
                </div>
              </div>

              <div className="slide5-card slide5-card-dark">
                <div className="slide5-card-num">02</div>
                <div className="slide5-card-text">
                  Поддержка и развитие IT-систем
                </div>
              </div>

              <div className="slide5-card slide5-card-accent">
                <div className="slide5-card-num">03</div>
                <div className="slide5-card-text">
                  Поддержка и развитие систем
                </div>
              </div>

            </div>

            <p className="slide5-bottom-accent">
              Формат и состав команды меняются под задачу
            </p>

          </div>

          {/* АБСОЛЮТНОЕ ИЗОБРАЖЕНИЕ */}
          <div className="slide5-image-wrapper">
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
                borderRadius: 'min(1.75rem, 2.5vw)'
              }}
            >
              <source src="/images/1855.mp4" type="video/mp4" />
              Ваш браузер не поддерживает видео.
            </video>
          </div>

        </div>
      </div>

      {/* Мобильная версия */}
      <div className="background-wrapper mobile-slide5">

        <div className="frame-background5">
          <video 
            autoPlay
            muted
            playsInline
            loop={false}
            onEnded={(e) => e.target.pause()}
            style={{
              position: 'absolute',
              top: '0',
              left: '0',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(45%)',
              zIndex: '1'
            }}
          >
            <source src="/images/1859.mp4" type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        </div>

        <div className="mob-slide5-content">

          {/* ЗАГОЛОВКИ */}
          <div className="mob-slide5-top">
            <p className="mob-slide5-pretitle">
              Работаем и с короткими, и с многолетними проектами
            </p>

            <h2 className="mob-slide5-title">
              ПОДБИРАЕМ ФОРМАТ ПОД ЗАДАЧИ БИЗНЕСА
            </h2>
          </div>

          {/* КАРТОЧКИ */}
          <div className="mob-slide5-cards">

            <div className="mob-slide5-card mob-slide5-card-light">
              <div className="mob-slide5-card-num">01</div>
              <div className="mob-slide5-card-text">
                Проекты полного цикла
              </div>
            </div>

            <div className="mob-slide5-card mob-slide5-card-dark">
              <div className="mob-slide5-card-num">02</div>
              <div className="mob-slide5-card-text">
                Поддержка и развитие IT-систем
              </div>
            </div>

            <div className="mob-slide5-card mob-slide5-card-accent">
              <div className="mob-slide5-card-num">03</div>
              <div className="mob-slide5-card-text">
                Поддержка и развитие систем
              </div>
            </div>

          </div>

          {/* НИЖНИЙ ТЕКСТ */}
          <p className="mob-slide5-bottom-accent">
            Формат и состав команды меняются под задачу
          </p>

        </div>
      </div>
    </div>
  );
}

export default Slide5;