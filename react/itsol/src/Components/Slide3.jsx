function Slide3() {
  return (
    <div className="main-container cont4 cont5">
      {/* ПК-версия */}
      <div className="background-wrapper pc-slide3">
        <div className="frame-background3">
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
              filter: 'brightness(70%)',
              zIndex: '1'
            }}
          >
            <source src="/images/1865.mp4" type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        </div>
        {/* ЛЕВОЕ ИЗОБРАЖЕНИЕ */}
        <div className="slide3-image">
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
              borderRadius: 'min(2.188rem, 3vw)'
            }}
          >
            <source src="/images/1844.mp4" type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        </div>

        <div className="content slide3-content">

          {/* КАРТОЧКИ */}
          <div className="slide3-cards">

            <div className="slide3-card slide3-card-1">
              <div className="gradient-plus3"></div>
              <div className="stat-label">
                Заводы <br />
                и промышленные <br />
                площадки
              </div>
            </div>

            <div className="slide3-card slide3-card-2">
              <div className="gradient-plus3"></div>
              <div className="stat-label">
                Сервис <br />
                и ритейл
              </div>
            </div>

            <div className="slide3-card slide3-card-3">
              <div className="gradient-plus3"></div>
              <div className="stat-label">
                Бизнес, где IT — <br />
                критическая функция
              </div>
            </div>

          </div>

          {/* ЗАГОЛОВОК */}
          <div className="corner-group">
          <div className="slide3-title">
            <p>Проекты с высокой ответственностью и долгим циклом</p>
            <h2>
              ДЛЯ КОГО <br />
              МЫ РАБОТАЕМ
            </h2>
          </div>
          <img src="/images/arrow.svg" alt="arrow" />
          </div>

        </div>
      </div>

      {/* Мобильная версия */}
      <div className="background-wrapper mobile-slide3">
        <div className="frame-background3">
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
              filter: 'brightness(60%)',
              zIndex: '1'
            }}
          >
            <source src="/images/1865.mp4" type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        </div>

        <div className="mob-content3">
          
          {/* ЗАГОЛОВОК */}
          <div className="mob-slide3-title">
            <p>Проекты с высокой ответственностью и долгим циклом</p>
            <h2>
              ДЛЯ КОГО <br />
              МЫ РАБОТАЕМ
            </h2>
          </div>

          {/* КАРТОЧКИ */}
          <div className="mob-slide3-cards">

            <div className="mob-slide3-card mob-slide3-card-1">
              <div className="mob-gradient-plus3"></div>
              <div className="mob-slide3-label">
                Заводы и промышленные площадки
              </div>
            </div>

            <div className="mob-slide3-card mob-slide3-card-2">
              <div className="mob-gradient-plus3"></div>
              <div className="mob-slide3-label">
                Сервис и ритейл
              </div>
            </div>

            <div className="mob-slide3-card mob-slide3-card-3">
              <div className="mob-gradient-plus3"></div>
              <div className="mob-slide3-label">
                Бизнес, где IT — критическая функция
              </div>
            </div>

          </div>

          {/* СТРЕЛКА */}
          <div className="mob-corner-group">
            <img src="/images/arrow.svg" alt="arrow" />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Slide3;