import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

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

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  products: Product[] = [
    { id: 1, name: 'Шоколадный трюфель', price: 120, emoji: '🍫', description: 'Нежный бельгийский шоколад' },
    { id: 2, name: 'Мармеладки', price: 80, emoji: '🍬', description: 'Фруктовые желейки' },
    { id: 3, name: 'Леденцы', price: 50, emoji: '🍭', description: 'Разноцветные леденцы на палочке' },
    { id: 4, name: 'Карамель', price: 90, emoji: '🍮', description: 'Мягкая сливочная карамель' },
    { id: 5, name: 'Зефир', price: 110, emoji: '☁️', description: 'Воздушный ванильный зефир' },
    { id: 6, name: 'Конфеты ассорти', price: 250, emoji: '🎁', description: 'Набор лучших конфет' },
  ];

  cart: CartItem[] = [];

  addToCart(product: Product) {
    const existing = this.cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  removeFromCart(id: number) {
    this.cart = this.cart.filter(item => item.id !== id);
  }

  changeQuantity(id: number, delta: number) {
    const item = this.cart.find(i => i.id === id);
    if (item) {
      item.quantity = Math.max(0, item.quantity + delta);
      if (item.quantity === 0) {
        this.removeFromCart(id);
      }
    }
  }

  get total(): number {
    return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  get totalItems(): number {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }
}
