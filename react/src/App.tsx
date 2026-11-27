import { useEffect, useMemo, useState, type FormEvent } from 'react';
import './App.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}
interface CartItem extends Product { quantity: number }
interface Order { id: number; items: CartItem[]; total: number; date: string; status: string }
type Role = 'user' | 'admin';

const initialProducts: Product[] = [
  { id: 1, name: 'Шоколадные трюфели', price: 120, image: 'https://images.unsplash.com/photo-1548907040-4ba9c3f1b1e9?auto=format&fit=crop&w=900&q=85', description: 'Нежный шоколад, какао и кремовая начинка', category: 'Шоколад' },
  { id: 2, name: 'Фруктовый мармелад', price: 80, image: 'https://images.unsplash.com/photo-1582058091504-9b4e8f4c7f7a?auto=format&fit=crop&w=900&q=85', description: 'Яркий микс фруктовых вкусов', category: 'Мармелад' },
  { id: 3, name: 'Леденцы', price: 50, image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=85', description: 'Прозрачные леденцы с фруктовым вкусом', category: 'Карамель' },
  { id: 4, name: 'Сливочная карамель', price: 90, image: 'https://images.unsplash.com/photo-1581327972230-8d7f4b4d2e0b?auto=format&fit=crop&w=900&q=85', description: 'Мягкая карамель с нежным сливочным вкусом', category: 'Карамель' },
  { id: 5, name: 'Ванильный зефир', price: 110, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85', description: 'Воздушный зефир с ароматом ванили', category: 'Зефир' },
  { id: 6, name: 'Конфетный набор', price: 250, image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85', description: 'Подарочный набор из любимых сладостей', category: 'Наборы' },
];

function readStorage<T>(key: string, fallback: T): T {
  try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) as T : fallback; }
  catch { return fallback; }
}

function App() {
  const [role, setRole] = useState<Role>(() => readStorage('candy-role', 'user'));
  const [balance, setBalance] = useState<number>(() => readStorage('candy-balance', 1000));
  const [products, setProducts] = useState<Product[]>(() => readStorage('candy-products', initialProducts));
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(() => readStorage('candy-orders', []));
  const [notice, setNotice] = useState('');
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newDescription, setNewDescription] = useState('');

  useEffect(() => { localStorage.setItem('candy-role', JSON.stringify(role)); }, [role]);
  useEffect(() => { localStorage.setItem('candy-balance', JSON.stringify(balance)); }, [balance]);
  useEffect(() => { localStorage.setItem('candy-products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('candy-orders', JSON.stringify(orders)); }, [orders]);

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product) => {
    setCart(current => {
      const existing = current.find(item => item.id === product.id);
      return existing ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    setNotice(`${product.name} добавлен в корзину`);
  };
  const changeQuantity = (id: number, delta: number) => setCart(current => current
    .map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item)
    .filter(item => item.quantity > 0));
  const checkout = () => {
    if (!cart.length) return;
    if (total > balance) { setNotice('Недостаточно средств на балансе.'); return; }
    const order: Order = { id: Date.now(), items: cart, total, date: new Date().toLocaleString('ru-RU'), status: 'Оплачен' };
    setBalance(value => value - total);
    setOrders(current => [order, ...current]);
    setCart([]);
    setNotice(`Заказ оформлен. Списано ${total} ₽.`);
  };
  const addFunds = (amount: number) => { setBalance(value => value + amount); setNotice(`Баланс пополнен на ${amount} ₽.`); };
  const addProduct = (event: FormEvent) => {
    event.preventDefault();
    if (!newName.trim() || !Number(newPrice) || Number(newPrice) <= 0 || !newImage.trim()) { setNotice('Заполни название, цену и ссылку на изображение.'); return; }
    setProducts(current => [...current, { id: Date.now(), name: newName.trim(), price: Number(newPrice), image: newImage.trim(), description: newDescription.trim() || 'Вкусная сладость для хорошего настроения', category: 'Новинки' }]);
    setNewName(''); setNewPrice(''); setNewImage(''); setNewDescription(''); setNotice('Товар добавлен в каталог.');
  };
  const deleteProduct = (id: number) => setProducts(current => current.filter(product => product.id !== id));

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top"><span className="brand-mark">S</span><span>Sweet<span className="brand-accent">Room</span><small>МАГАЗИН СЛАДОСТЕЙ</small></span></a>
        <nav className="nav-links"><a href="#catalog">Каталог</a><a href="#cart">Корзина <span className="nav-count">{itemCount}</span></a>{role === 'admin' && <a href="#admin">Управление</a>}</nav>
        <div className="header-actions">
          <div className="balance-pill"><span className="balance-label">Баланс</span><strong>{balance.toLocaleString('ru-RU')} ₽</strong></div>
          <label className="role-switch"><span>{role === 'admin' ? 'Администратор' : 'Пользователь'}</span><select value={role} onChange={event => { setRole(event.target.value as Role); setNotice('Режим профиля изменён.'); }} aria-label="Выбор профиля"><option value="user">Пользователь</option><option value="admin">Администратор</option></select></label>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy"><span className="eyebrow">МАЛЕНЬКИЕ РАДОСТИ КАЖДЫЙ ДЕНЬ</span><h1>Сладкое настроение<br/><span>в каждой покупке.</span></h1><p>Собери любимые сладости — мы позаботимся о том, чтобы день стал чуточку вкуснее.</p><a className="primary-button hero-button" href="#catalog">В каталог <span>↘</span></a><div className="hero-note"><span className="note-dot"/> Свежие сладости · Удобная оплата с баланса</div></div>
          <div className="hero-visual"><img src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1400&q=90" alt="Ассорти шоколадных сладостей"/><div className="hero-sticker"><span>СЛАДКО</span><strong>жить!</strong></div></div>
        </section>
        {notice && <div className="notice" role="status"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Закрыть">×</button></div>}
        <section className="catalog-section" id="catalog"><div className="section-heading"><div><span className="eyebrow">НАШ АССОРТИМЕНТ</span><h2>Выбери свою сладость</h2></div><p>{products.length} товаров<br/>в каталоге</p></div>
          <div className="product-grid">{products.map(product => <article className="product-card" key={product.id}><div className="product-photo"><img src={product.image} alt={product.name} loading="lazy" onError={event => { event.currentTarget.src = 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85'; }}/><span className="product-category">{product.category}</span>{role === 'admin' && <button className="delete-product" onClick={() => deleteProduct(product.id)} title="Удалить товар">×</button>}</div><div className="product-info"><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>{product.price} <span>₽</span></strong><button className="add-button" onClick={() => addToCart(product)} aria-label={`Добавить ${product.name} в корзину`}>Добавить <span>+</span></button></div></div></article>)}</div>
        </section>
        <section className="shop-bottom" id="cart"><div className="cart-panel"><div className="panel-heading"><div><span className="eyebrow">ВАШ ВЫБОР</span><h2>Корзина <span className="cart-count">{itemCount}</span></h2></div><button className="clear-cart" onClick={() => setCart([])} disabled={!cart.length}>Очистить</button></div>{cart.length === 0 ? <div className="empty-cart"><div className="empty-symbol">＋</div><h3>Корзина пока пустая</h3><p>Добавь что-нибудь вкусное из каталога.</p></div> : <div className="cart-list">{cart.map(item => <div className="cart-row" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-details"><strong>{item.name}</strong><span>{item.price} ₽ за шт.</span><div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Уменьшить">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Увеличить">+</button></div></div><strong className="line-total">{item.price * item.quantity} ₽</strong></div>)}</div>}<div className="checkout-summary"><div><span>Итого</span><strong>{total} ₽</strong></div><div><span>Баланс после покупки</span><strong className={total > balance ? 'negative' : ''}>{balance - total} ₽</strong></div><button className="checkout-button" onClick={checkout} disabled={!cart.length}>Оплатить с баланса <span>↗</span></button>{total > balance && <p className="insufficient">Не хватает {(total - balance).toLocaleString('ru-RU')} ₽ для оплаты.</p>}</div></div>
          <aside className="account-panel"><span className="eyebrow">МОЙ ПРОФИЛЬ</span><div className="account-avatar">{role === 'admin' ? 'A' : 'U'}</div><h2>{role === 'admin' ? 'Администратор' : 'Покупатель'}</h2><p className="account-subtitle">{role === 'admin' ? 'Режим управления магазином' : 'Демо-профиль пользователя'}</p><div className="account-balance"><span>Текущий баланс</span><strong>{balance.toLocaleString('ru-RU')} ₽</strong></div>{role === 'user' ? <div className="fund-buttons"><span>Демо-пополнение</span><button onClick={() => addFunds(250)}>+250 ₽</button><button onClick={() => addFunds(500)}>+500 ₽</button></div> : <div className="admin-balance-controls"><span>Пополнить баланс пользователя</span><button onClick={() => addFunds(500)}>Добавить 500 ₽</button><button onClick={() => addFunds(1000)}>Добавить 1 000 ₽</button></div>}<div className="account-footnote">Баланс и заказы сохраняются в этом браузере.</div></aside></section>
        {role === 'admin' && <section className="admin-section" id="admin"><div className="section-heading"><div><span className="eyebrow">ADMIN</span><h2>Управление магазином</h2></div><p>Демо-инструменты<br/>администратора</p></div><div className="admin-grid"><form className="admin-card add-product-form" onSubmit={addProduct}><h3>Добавить товар</h3><label>Название<input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Например, шоколад"/></label><label>Цена, ₽<input type="number" min="1" value={newPrice} onChange={e => setNewPrice(e.target.value)} placeholder="120"/></label><label>Ссылка на фото<input value={newImage} onChange={e => setNewImage(e.target.value)} placeholder="https://..."/></label><label>Описание<input value={newDescription} onChange={e => setNewDescription(e.target.value)} placeholder="Краткое описание"/></label><button className="checkout-button" type="submit">Добавить в каталог +</button></form><div className="admin-card orders-card"><h3>История заказов</h3>{orders.length === 0 ? <p className="admin-empty">Заказов пока нет.</p> : orders.map(order => <div className="order-history-item" key={order.id}><div><strong>Заказ #{String(order.id).slice(-5)}</strong><small>{order.date}</small><small>{order.items.map(item => `${item.name} × ${item.quantity}`).join(', ')}</small></div><strong>{order.total} ₽</strong></div>)}</div></div></section>}
      </main>
      <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">S</span><span>Sweet<span className="brand-accent">Room</span></span></a><span>Сделано с любовью к сладостям.</span><a href="#top">Наверх ↑</a></footer>
    </div>
  );
}
export default App;
