function Slide2() {
    return ( 
    <div className="main-container">
        {/* ПК-версия (без изменений) */}
        <div className="background-wrapper pc-slide2">
            <div className="frame-background2">
              <video 
                autoPlay
                muted
                playsInline
                loop={false}
                onEnded={(e) => e.target.pause()}
                style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  width: 'min(100vh, 50vw)',
                  height: 'min(100vh, 100%)',
                  objectFit: 'cover',
                  filter: 'brightness(40%)',
                  zIndex: '1'
                }}
              >
                <source src="/images/1848.mp4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>
            
            <div className="content">
                
                <main className="main-content">
                    <div className="top-section2">
                        <div className="company-title2">
                            <h2>Стабильность <br /> и долгосрочная работа</h2>
                            <p>Работаем с системами, от которых напрямую зависит ваш бизнес</p>
                        </div>
                    </div>
                    
                    <div className="bottom-section">
                        <div className="stats">
                            <div className="stat-item2 it1">
                                <h1>01</h1>
                                <div className="stat-label">Внедрение и поддержка 1С решений</div>
                            </div>
                            
                            <div className="stat-item2 it2">
                                <h1>02</h1>
                                <div className="stat-label">Разработка решений под бизнес требования</div>
                            </div>
                            
                            <div className="stat-item2 it3">
                                <h1>03</h1>
                                <div className="stat-label">Проектирование, развитие и поддержка инфраструктуры</div>
                            </div>
                            
                            <div className="stat-item2 it4">
                                <h1>04</h1>
                                <div className="stat-label">Проектирование, развитие и поддержка инфраструктуры</div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>

        {/* Мобильная версия - ПЕРЕДЕЛАНА */}
        <div className="background-wrapper mobile-slide2">
            <div className="frame-background2">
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
                  filter: 'brightness(40%)',
                  zIndex: '1'
                }}
              >
                <source src="/images/1848.mp4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>
            
            {/* НОВАЯ СТРУКТУРА ДЛЯ МОБИЛКИ */}
            <div className="mob-content2-new">
                {/* ЗАГОЛОВОК СВЕРХУ */}
                <div className="mob-title-section2">
                    <h2>Стабильность и долгосрочная работа</h2>
                    <p>Работаем с системами, от которых напрямую зависит ваш бизнес</p>
                </div>
                
                {/* ПУНКТИКИ ВНИЗУ */}
                <div className="mob-cards-bottom2">
                    <div className="mob-card-bottom2 mob-card-bottom2-1">
                        <div className="mob-card-number2">01</div>
                        <div className="mob-card-text2">Внедрение и поддержка 1С решений</div>
                    </div>
                    
                    <div className="mob-card-bottom2 mob-card-bottom2-2">
                        <div className="mob-card-number2">02</div>
                        <div className="mob-card-text2">Разработка решений под бизнес требования</div>
                    </div>
                    
                    <div className="mob-card-bottom2 mob-card-bottom2-3">
                        <div className="mob-card-number2">03</div>
                        <div className="mob-card-text2">Проектирование, развитие и поддержка инфраструктуры</div>
                    </div>
                    
                    <div className="mob-card-bottom2 mob-card-bottom2-4">
                        <div className="mob-card-number2">04</div>
                        <div className="mob-card-text2">Проектирование, развитие и поддержка инфраструктуры</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Slide2;