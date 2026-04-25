import { useState, useEffect, useCallback } from 'react';
import './App.css';
import Slide1 from './Components/Slide1';
import Slide2 from './Components/Slide2';
import Slide3 from './Components/Slide3';
import Slide4 from './Components/Slide4';
import Slide5 from './Components/Slide5';
import Slide6 from './Components/Slide6';
import Slide7 from './Components/Slide7';
import Slide8 from './Components/Slide8';

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [slideProgress, setSlideProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Определяем мобилку
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Логика для ПК (слайдер)
  const slides = [
    { component: Slide1, id: 1 },
    { component: Slide2, id: 2 },
    { component: Slide3, id: 3 },
    { component: Slide4, id: 4 },
    { component: Slide5, id: 5 },
    { component: Slide6, id: 6 },
    { component: Slide7, id: 7 },
    { component: Slide8, id: 8 }
  ];

  const CurrentSlideComponent = slides[currentSlide - 1]?.component;

  const goToSlide = useCallback((num) => {
    if (isAnimating || isMobile) return;
    
    const targetSlide = Math.max(1, Math.min(8, num));
    if (targetSlide === currentSlide) return;
    
    setIsAnimating(true);
    setSlideProgress(0);
    
    setTimeout(() => {
      setCurrentSlide(targetSlide);
      setIsAnimating(false);
      setIsMenuOpen(false);
    }, 300);
    
  }, [currentSlide, isAnimating, isMobile]);

  // Прогресс заполнился
  useEffect(() => {
    if (isMobile) return;
    if (slideProgress >= 100 && currentSlide < 8 && !isAnimating) {
      setTimeout(() => goToSlide(currentSlide + 1), 100);
    }
  }, [slideProgress, currentSlide, goToSlide, isAnimating, isMobile]);

  // КОЛЕСО - ОЧЕНЬ БЫСТРО
  useEffect(() => {
    if (isMobile) return;
    
    const handleWheel = (e) => {
      if (isAnimating) return;
      
      e.preventDefault();
      
      if (e.deltaY > 5) {
        setSlideProgress(prev => {
          const newProgress = Math.min(100, prev + 35);
          return newProgress;
        });
      } else if (e.deltaY < -5) {
        goToSlide(currentSlide - 1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [currentSlide, isAnimating, goToSlide, isMobile]);

  // Клик по стрелке
  const handleArrowClick = () => {
    if (isMobile) return;
    setSlideProgress(100);
  };

  // Рендер мобилки — все слайды подряд
  if (isMobile) {
    return (
      <div className="App mobile-app">
        {/* ФИКСИРОВАННАЯ ШАПКА */}
        <div className="top-header">
          <div className="header-left">
            <span className="header-logo">IT SOLUTION</span>
            <div className="accent-rectangle"></div>
          </div>
          <div className="header-right">
            <div className="imgs">
              <img 
                className="header-img menu-btn mobile-menu-icon" 
                src="/images/menu.svg" 
                alt="menu" 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              />
            </div>
          </div>
        </div>

        {/* МОБИЛЬНОЕ МЕНЮ */}
        {isMenuOpen && (
          <div className="nav-menu">
            <div className="nav-menu-content">
              <div className="nav-menu-grid">
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide1')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  Экспертиза
                </div>
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide2')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  Стабильность
                </div>
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide3')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  Для кого
                </div>
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide4')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  Эффективность
                </div>
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide5')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  Форматы
                </div>
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide6')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  Команда
                </div>
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide7')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  География
                </div>
                <div className="nav-menu-item" onClick={() => { document.getElementById('slide8')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}>
                  Контакты
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ВСЕ СЛАЙДЫ ПОДРЯД */}
        <div id="slide1"><Slide1 /></div>
        <div id="slide2"><Slide2 /></div>
        <div id="slide3"><Slide3 /></div>
        <div id="slide4"><Slide4 /></div>
        <div id="slide5"><Slide5 /></div>
        <div id="slide6"><Slide6 /></div>
        <div id="slide7"><Slide7 /></div>
        <div id="slide8"><Slide8 /></div>
      </div>
    );
  }

  // Рендер ПК-версии
  return (
    <div className="App">
      {/* ФИКСИРОВАННАЯ ШАПКА */}
      <div className="top-header">
        <div className="header-left">
          <span className="header-logo">IT SOLUTION</span>
          <div className="accent-rectangle"></div>
        </div>
        
        {/* МИНИМАЛИСТИЧНОЕ МЕНЮ ПОД ШАПКОЙ СПРАВА */}
        <div className="header-menu-minimal">
          <div className="menu-items-row">
            <span 
              className={`menu-item ${currentSlide === 1 ? 'active' : ''}`}
              onClick={() => goToSlide(1)}
            >
              Экспертиза
            </span>
            <span className="menu-divider">/</span>
            <span 
              className={`menu-item ${currentSlide === 2 ? 'active' : ''}`}
              onClick={() => goToSlide(2)}
            >
              Стабильность
            </span>
            <span className="menu-divider">/</span>
            <span 
              className={`menu-item ${currentSlide === 3 ? 'active' : ''}`}
              onClick={() => goToSlide(3)}
            >
              Для кого
            </span>
            <span className="menu-divider">/</span>
            <span 
              className={`menu-item ${currentSlide === 4 ? 'active' : ''}`}
              onClick={() => goToSlide(4)}
            >
              Эффективность
            </span>
            <span className="menu-divider">/</span>
            <span 
              className={`menu-item ${currentSlide === 5 ? 'active' : ''}`}
              onClick={() => goToSlide(5)}
            >
              Форматы
            </span>
            <span className="menu-divider">/</span>
            <span 
              className={`menu-item ${currentSlide === 6 ? 'active' : ''}`}
              onClick={() => goToSlide(6)}
            >
              Команда
            </span>
            <span className="menu-divider">/</span>
            <span 
              className={`menu-item ${currentSlide === 7 ? 'active' : ''}`}
              onClick={() => goToSlide(7)}
            >
              География
            </span>
            <span className="menu-divider">/</span>
            <span 
              className={`menu-item ${currentSlide === 8 ? 'active' : ''}`}
              onClick={() => goToSlide(8)}
            >
              Контакты
            </span>
          </div>
        </div>

        <div className="header-right">
          <div className="imgs">
            <img 
              className="header-img" 
              src="/images/home.svg" 
              alt="home" 
              onClick={() => goToSlide(1)} 
            />
            <img 
              className="header-img" 
              src="/images/call.svg" 
              alt="call" 
              onClick={() => goToSlide(8)} 
            />
          </div>
        </div>
      </div>

      {/* ТЕКУЩИЙ СЛАЙД */}
      <div className={isAnimating ? 'slide-exit' : 'slide-enter'}>
        {CurrentSlideComponent && <CurrentSlideComponent />}
      </div>

      {/* ПРОГРЕСС-БАР */}
      {currentSlide < 8 && (
        <div className="scroll-progress-indicator">
          {/* <div 
            className="scroll-progress-arrow"
            onClick={handleArrowClick}
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 4L20 15H4L12 4Z" fill="rgb(27,178,167)" />
            </svg>
          </div> */}
          <div className="scroll-progress-bar">
            <div 
              className="scroll-progress-fill" 
              style={{ height: `${slideProgress}%` }}
            />
          </div>
          <div className="scroll-progress-text">
            0{currentSlide} / 08
          </div>
        </div>
      )}
    </div>
  );
}

export default App;