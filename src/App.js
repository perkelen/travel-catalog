import React, { useState } from 'react';
import './App.css';

function App() {
  // 1. Состояние для списка путешествий
  const [travels, setTravels] = useState([
    { id: 1, country: 'Италия', title: 'Римские каникулы', desc: 'Прогулки по вечному городу и дегустация пиццы.', likes: 5 },
    { id: 2, country: 'Япония', title: 'Цветение сакуры', desc: 'Путешествие в Токио и Киото в самый красивый сезон.', likes: 12 },
    { id: 3, country: 'Исландия', title: 'Северное сияние', desc: 'Ледники, гейзеры и магия ночного неба.', likes: 8 },
  ]);

  // 2. Состояния для формы и фильтра
  const [filter, setFilter] = useState('');
  const [newTravel, setNewTravel] = useState({ country: '', title: '', desc: '' });

  // Функция добавления новой карточки
  const addTravel = (e) => {
    e.preventDefault();
    if (!newTravel.country || !newTravel.title) return;
    
    const card = {
      ...newTravel,
      id: Date.now(),
      likes: 0
    };
    setTravels([card, ...travels]);
    setNewTravel({ country: '', title: '', desc: '' }); // Очистка формы
  };

  // Функция лайка
  const handleLike = (id) => {
    setTravels(travels.map(t => t.id === id ? { ...t, likes: t.likes + 1 } : t));
  };

  // Фильтрация списка
  const filteredTravels = travels.filter(t => 
    t.country.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>🌍 Travel Catalog</h1>
      </header>

      {/* Форма добавления */}
      <section className="form-section">
        <h2>Добавить новое путешествие</h2>
        <form onSubmit={addTravel} className="travel-form">
          <input 
            type="text" 
            placeholder="Страна" 
            value={newTravel.country}
            onChange={(e) => setNewTravel({...newTravel, country: e.target.value})}
          />
          <input 
            type="text" 
            placeholder="Название" 
            value={newTravel.title}
            onChange={(e) => setNewTravel({...newTravel, title: e.target.value})}
          />
          <textarea 
            placeholder="Краткое описание" 
            value={newTravel.desc}
            onChange={(e) => setNewTravel({...newTravel, desc: e.target.value})}
          />
          <button type="submit">Добавить</button>
        </form>
      </section>

      {/* Фильтр */}
      <section className="filter-section">
        <input 
          type="text" 
          placeholder="🔍 Фильтр по стране..." 
          className="filter-input"
          onChange={(e) => setFilter(e.target.value)}
        />
      </section>

      {/* Список карточек */}
      <div className="catalog">
        {filteredTravels.map(t => (
          <div key={t.id} className="card">
            <div className="card-content">
              <span className="badge">{t.country}</span>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
            <div className="card-footer">
              <button onClick={() => handleLike(t.id)} className="like-btn">
                ❤️ {t.likes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;