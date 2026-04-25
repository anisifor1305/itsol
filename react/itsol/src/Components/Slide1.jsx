function Slide1() {
    return ( 
    <div className="main-container">
        {/* ПК-версия (без изменений) */}
        <div className="background-wrapper pc-slide">
            <div className="frame-background">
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
                <source src="/images/1869.mp4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>
            
            <div className="cut-corner">
                <div className="expertise-block">
                    <div className="expertise-header">
                        <span className="expertise-text">ЭКСПЕРТИЗА И ПОДХОД</span>
                    </div>
                </div>
            </div>
            
            <div className="cut-corner-top-left">
                <h1 className="corner-text">
                    Берёмся за IT-задачи любого масштаба: внедрение, развитие<br/>
                    и поддержка систем, от простых решений до критичных платформ
                </h1>
            </div>
            
            <div className="content">
                <header className="header">
                    {/* <button className="discuss-btn">
                        Обсудить проект
                    </button> */}
                </header>
                
                <main className="main-content">
                    <div className="top-section">
                        <div className="company-title">
                            <h2>Профессиональные<br/><span className="highlight">IT – решения для бизнеса</span></h2>
                        </div>
                    </div>
                    
                    <div className="bottom-section">
                        <div className="stats">
                            <div className="stat-item">
                                <div className="stat-value"><span className="highlight">&gt;10 </span>лет</div>
                                <div className="stat-label">опыта внедрения и сопровождении IT-систем</div>
                                <div className="gradient-plus"></div>
                            </div>
                            
                            <div className="stat-item">
                                <div className="stat-value">в <span className="highlight">3</span> раза</div>
                                <div className="stat-label">сокращаем время внедрения решений</div>
                                <div className="gradient-plus"></div>
                            </div>
                            
                            <div className="stat-item">
                                <div className="stat-value">до <span className="highlight">50%</span></div>
                                <div className="stat-label">оптимизируем IT затраты</div>
                                <div className="gradient-plus"></div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>

        {/* Мобильная версия - ИЗМЕНЯЕМ СТРУКТУРУ */}
        <div className="mobile-slide-wrapper">
          {/* Угловой текст МЕЖДУ ШАПКОЙ И СЛАЙДОМ */}
          <div className="mob-corner-text">
            <p>Берёмся за IT-задачи любого масштаба: внедрение, развитие и поддержка систем, от простых решений до критичных платформ</p>
          </div>
          
          {/* Сам слайд */}
          <div className="background-wrapper mobile-slide">
            <div className="frame-background">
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
                <source src="/images/1869.mp4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>
            
            <div className="mob-content">
                <header className="mob-header">
                    {/* <button className="mob-discuss-btn">
                        Обсудить проект
                    </button> */}
                </header>
                
                <main className="mob-main-content">
                    <div className="mob-top-section">
                        <div className="mob-company-title">
                            <h2>Профессиональные<br/><span className="highlight">IT – решения для бизнеса</span></h2>
                        </div>
                    </div>
                    
                    <div className="mob-bottom-section">
                        <div className="mob-stats">
                            <div className="mob-stat-item">
                                <div className="mob-stat-value"><span className="highlight">&gt;10 </span>лет</div>
                                <div className="mob-stat-label">опыта внедрения и сопровождении IT-систем</div>
                                <div className="mob-gradient-plus"></div>
                            </div>
                            
                            <div className="mob-stat-item">
                                <div className="mob-stat-value">в <span className="highlight">3</span> раза</div>
                                <div className="mob-stat-label">сокращаем время внедрения решений</div>
                                <div className="mob-gradient-plus"></div>
                            </div>
                            
                            <div className="mob-stat-item">
                                <div className="mob-stat-value">до <span className="highlight">50%</span></div>
                                <div className="mob-stat-label">оптимизируем IT затраты</div>
                                <div className="mob-gradient-plus"></div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
          </div>
        </div>
    </div>
    );
}

export default Slide1;