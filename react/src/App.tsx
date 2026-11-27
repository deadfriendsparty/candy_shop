import { useState } from 'react';
import './App.css';

interface Product {
  id: number;
  name: string;
  price: number;
  emoji: string;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  { id: 1, name: 'Шоколадный трюфель', price: 120, emoji: '🍫', description: 'Нежный бельгийский шоколад' },
  { id: 2, name: 'Мармеладки', price: 80, emoji: '🍬', description: 'Фруктовые желейки' },
  { id: 3, name: 'Леденцы', price: 50, emoji: '🍭', description: 'Разноцветные леденцы на палочке' },
  { id: 4, name: 'Карамель', price: 90, emoji: '🍮', description: 'Мягкая сливочная карамель' },
  { id: 5, name: 'Зефир', price: 110, emoji: '☁️', description: 'Воздушный ванильный зефир' },
  { id: 6, name: 'Конфеты ассорти', price: 250, emoji: '🎁', description: 'Набор лучших конфет' },
];

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const changeQuantity = (id: number, delta: number) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <header>
        <h1>🍭 Сладкий Рай</h1>
        <div className="cart-badge">
          🛒 Корзина: {totalItems} | {total} ₽
        </div>
      </header>

      <main>
        <section className="products">
          <h2>Наши сладости</h2>
          <div className="product-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="emoji">{product.emoji}</div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="price">{product.price} ₽</div>
                <button onClick={() => addToCart(product)}>В корзину</button>
              </div>
            ))}
          </div>
        </section>

        <section className="cart">
          <h2>Корзина</h2>
          {cart.length === 0 ? (
            <p className="empty">Корзина пуста 😢</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <span className="emoji">{item.emoji}</span>
                  <div className="info">
                    <strong>{item.name}</strong>
                    <div>{item.price} ₽ × {item.quantity}</div>
                  </div>
                  <div className="controls">
                    <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    <button className="remove" onClick={() => removeFromCart(item.id)}>✕</button>
                  </div>
                </div>
              ))}
              <div className="total">
                <strong>Итого: {total} ₽</strong>
                <button className="checkout">Оформить заказ</button>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
