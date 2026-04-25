function Slide7() {
  return (
    <div className="main-container cont4 cont5">
      {/* ПК-версия */}
      <div className="background-wrapper pc-slide7">

        {/* ФОН С ПЛАНЕТОЙ */}
        <div className="frame-background7"></div>

        <div className="slide7-content">

          {/* ВЕРХНИЙ БЛОК */}
          <div className="slide7-header-row">
            <div className="slide7-header-left">
              <h2 className="slide7-title">
                ГЕОГРАФИЯ<br />И ФОРМАТ РАБОТЫ
              </h2>
              <p className="slide7-subtitle">
                Подключаемся к проектам в любом формате
              </p>
            </div>

            <div className="slide7-header-right">
              <span className="slide7-green-accent">
                <img src="/images/plus.svg" alt="plus" />
                <div className="gradient-plus7"></div> Формат подбирается<br />под задачи проекта
              </span>
            </div>
          </div>

          {/* ОТСТУП */}
          <div className="slide7-spacer"></div>

          {/* КАРТОЧКИ */}
          <div className="slide7-cards">

            <div className="slide7-card slide7-card-light">
              <p>Ваше<br />местоположение<br />не имеет значения</p>
            </div>

            <div className="slide7-card slide7-card-dark">
              <p>Удалённый<br />формат</p>
            </div>

            <div className="slide7-card slide7-card-dark2">
              <p>Гибридный<br />формат</p>
            </div>

            <div className="slide7-card slide7-card-light">
              <p>Выезд<br />на вашу<br />площадку</p>
            </div>

          </div>

        </div>
      </div>

      {/* Мобильная версия */}
      <div className="background-wrapper mobile-slide7">

        {/* ФОН С ПЛАНЕТОЙ */}
        <div className="frame-background7"></div>

        <div className="mob-slide7-content">

          {/* ВЕРХНИЙ БЛОК */}
          <div className="mob-slide7-header">
            <div className="mob-slide7-header-left">
              <h2 className="mob-slide7-title">
                ГЕОГРАФИЯ И ФОРМАТ РАБОТЫ
              </h2>
              <p className="mob-slide7-subtitle">
                Подключаемся к проектам в любом формате
              </p>
            </div>

            <div className="mob-slide7-green-accent">
              <img src="/images/plus.svg" alt="plus" />
              <span>Формат подбирается под задачи проекта</span>
            </div>
          </div>

          {/* КАРТОЧКИ */}
          <div className="mob-slide7-cards">

            <div className="mob-slide7-card mob-slide7-card-light">
              <p>Ваше местоположение не имеет значения</p>
            </div>

            <div className="mob-slide7-card mob-slide7-card-dark">
              <p>Удалённый формат</p>
            </div>

            <div className="mob-slide7-card mob-slide7-card-dark2">
              <p>Гибридный формат</p>
            </div>

            <div className="mob-slide7-card mob-slide7-card-light">
              <p>Выезд на вашу площадку</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Slide7;