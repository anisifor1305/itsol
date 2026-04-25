import { useState } from 'react';

function Slide8() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    agreement: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.agreement) {
      setError('Необходимо согласие на обработку данных');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Введите корректный email');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // МЕНЯЕМ ТОЛЬКО ЭТУ ЧАСТЬ - URL и заголовки
      const API_URL = window.location.hostname === 'localhost' 
        ? 'http://localhost:8000/api/contact'
        : 'https://it-sols.com/api/contact';
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim()
          // agreement не отправляем - это только фронт
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // Обрабатываем ошибки валидации от Laravel
        if (response.status === 422 && data.errors) {
          // Берем первую ошибку для показа
          const firstError = Object.values(data.errors)[0]?.[0];
          throw new Error(firstError || 'Ошибка валидации данных');
        }
        throw new Error(data.message || 'Ошибка отправки');
      }

      // Успех
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        agreement: false
      });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);

    } catch (err) {
      setError(err.message || 'Ошибка отправки. Попробуйте позже.');
      console.error('Form error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ВЕРСТКА ОСТАЕТСЯ ПОЛНОСТЬЮ ПРЕЖНЕЙ, БЕЗ ИЗМЕНЕНИЙ
  return (
    <div className="main-container cont4">
      {/* ПК-версия */}
      <div className="background-wrapper pc-slide8">

        <div className="frame-background8"></div>

        <div className="slide8-content">

          <div className="slide8-left">
            <div className="groupitems8">
                <h2 className="slide8-title">
                Обсудим<br />ваш проект
                </h2>
                <img src="/images/arrow3.svg" alt="arrow" />
            </div>

            {/* ФОРМА ОБРАТНОЙ СВЯЗИ */}
            <form className="feedback-form" onSubmit={handleSubmit}>
              {/* ИМЯ - на всю ширину */}
              <input 
                type="text" 
                name="name"
                placeholder="Имя" 
                className="form-input-full" 
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
              
              {/* ТЕЛЕФОН И EMAIL - в одну строку */}
              <div className="form-row">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Телефон" 
                  className="form-input" 
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email" 
                  className="form-input" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>
              
              <textarea 
                name="message"
                placeholder="Расскажите о вашем проекте..." 
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
              ></textarea>
              
              {isSubmitted && (
                <div className="form-success">
                  Мы с вами свяжемся!
                </div>
              )}

              {error && (
                <div className="form-error">
                  {error}
                </div>
              )}

              <div className="form-footer">
                <label className="form-checkbox">
                  <input 
                    type="checkbox" 
                    name="agreement"
                    checked={formData.agreement}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  <span className="checkmark"></span>
                  <span className="checkbox-text">Согласен с обработкой персональных данных</span>
                </label>
                <button 
                  type="submit" 
                  className="form-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Отправка...' : 'Отправить'}
                </button>
              </div>
            </form>

            <p className="slide8-bottom-accent">
              Подключаемся к проектам любой сложности и масштаба
            </p>

          </div>

          <div className="slide8-right">
            <img
              src="/images/phone.png"
              alt="phone"
              className="slide8-image"
            />
          </div>

        </div>
      </div>

      {/* Мобильная версия - ВСЕ ПОЛЯ В СТОЛБИК */}
      <div className="background-wrapper mobile-slide8">

        <div className="frame-background8"></div>

        <div className="mob-slide8-content">

          <div className="mob-slide8-header">
            <h2 className="mob-slide8-title">
              Обсудим ваш проект
            </h2>
          </div>

          <form className="mob-feedback-form" onSubmit={handleSubmit}>
            {/* ВСЕ ПОЛЯ В СТОЛБИК */}
            <div className="mob-form-column">
              <input 
                type="text" 
                name="name"
                placeholder="Имя" 
                className="mob-form-input" 
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
              
              <input 
                type="tel" 
                name="phone"
                placeholder="Телефон" 
                className="mob-form-input" 
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
              
              <input 
                type="email" 
                name="email"
                placeholder="Email" 
                className="mob-form-input" 
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
            </div>
            
            <textarea 
              name="message"
              placeholder="Расскажите о вашем проекте..." 
              className="mob-form-textarea"
              value={formData.message}
              onChange={handleChange}
              disabled={isSubmitting}
            ></textarea>
            
            {isSubmitted && (
              <div className="mob-form-success">
                Мы с вами свяжемся!
              </div>
            )}

            {error && (
              <div className="mob-form-error">
                {error}
              </div>
            )}

            <div className="mob-form-footer">
              <label className="mob-form-checkbox">
                <input 
                  type="checkbox" 
                  name="agreement"
                  checked={formData.agreement}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <span className="mob-checkmark"></span>
                <span className="mob-checkbox-text">Согласен с обработкой персональных данных</span>
              </label>
              <button 
                type="submit" 
                className="mob-form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Отправка...' : 'Отправить'}
              </button>
            </div>
          </form>

          <div className="mob-slide8-image-wrapper">
            <img
              src="/images/phone.png"
              alt="phone"
              className="mob-slide8-image"
            />
          </div>

          <p className="mob-slide8-bottom-accent">
            Подключаемся к проектам любой сложности и масштаба
          </p>

        </div>
      </div>
    </div>
  );
}

export default Slide8;