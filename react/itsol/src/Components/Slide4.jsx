function Slide4() {
  return (
    <div className="main-container cont4">
      {/* ПК-версия */}
      <div className="background-wrapper pc-slide4">
        {/* ФОН СЛАЙДА - БЕЗ ВИДЕО */}
        <div className="frame-background4"></div>

        <div className="content4 slide4-content">

          {/* ЛЕВЫЙ ТЕКСТ */}
          <div className="slide4-left-text">
            <div className="textgroup4">
              <p className="slide4-pretitle">
                Не просто внедряем, а оптимизируем IT под бизнес
              </p>

              <h1 className="slide4-title">
                ФОКУС<br />
                НА ЭФФЕКТИВНОСТИ<br />
                И УСТОЙЧИВОМ<br />
                РЕЗУЛЬТАТЕ
              </h1>
            </div>

            <p className="slide4-bottom-text">
              Результат важнее<br />формального процесса
            </p>
          </div>

          {/* ПРАВЫЙ КОНТЕНТ */}
          <div className="slide4-right">

            {/* ЛЕВЫЙ СТОЛБЕЦ */}
            <div className="slide4-column slide4-column-left">
              <div className="slide4-box slide4-box-dark">
                Экономим время<br />и бюджет
              </div>

              <div className="slide4-box slide4-box-light">
                Оптимизируем решения под реальные задачи
              </div>
            </div>

            {/* ПРАВЫЙ СТОЛБЕЦ */}
            <div className="slide4-column slide4-column-right">
              <div className="slide4-box slide4-box-gray">
                Анализируем процессы<br />
                и предлагаем оптимальное решение
              </div>

              <div className="slide4-image">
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
                    borderRadius: 'min(1.5rem, 2vw)'
                  }}
                >
                  <source src="/images/1840.mp4" type="video/mp4" />
                  Ваш браузер не поддерживает видео.
                </video>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Мобильная версия */}
      <div className="background-wrapper mobile-slide4">
        {/* ФОН СЛАЙДА - БЕЗ ВИДЕО */}
        <div className="frame-background4"></div>

        <div className="mob-content4">

          {/* ВЕРХНИЙ ТЕКСТ */}
          <div className="mob-slide4-top">
            <p className="mob-slide4-pretitle">
              Не просто внедряем, а оптимизируем IT под бизнес
            </p>

            <h1 className="mob-slide4-title">
              ФОКУС НА ЭФФЕКТИВНОСТИ И УСТОЙЧИВОМ РЕЗУЛЬТАТЕ
            </h1>
          </div>

          {/* КАРТОЧКИ */}
          <div className="mob-slide4-cards">
            <div className="mob-slide4-box mob-slide4-box-dark">
              Экономим время и бюджет
            </div>

            <div className="mob-slide4-box mob-slide4-box-light">
              Оптимизируем решения под реальные задачи
            </div>

            <div className="mob-slide4-box mob-slide4-box-gray">
              Анализируем процессы и предлагаем оптимальное решение
            </div>

            <div className="mob-slide4-image">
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
                <source src="/images/1840.mp4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>
          </div>

          {/* НИЖНИЙ ТЕКСТ */}
          <p className="mob-slide4-bottom-text">
            Результат важнее формального процесса
          </p>

        </div>
      </div>
    </div>
  );
}

export default Slide4;