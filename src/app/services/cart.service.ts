import { Injectable, signal, computed, effect } from '@angular/core';
import { Product } from './product.service';

export interface CartItem {
  id: string; // unique combination of product.id + size + color
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartItems = signal<CartItem[]>([]);

  readonly items = this.cartItems.asReadonly();

  // Computations
  readonly cartCount = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.product.price * item.quantity, 0)
  );

  readonly shipping = computed(() => {
    const sub = this.subtotal();
    if (sub === 0) return 0;
    return sub >= 150.00 ? 0 : 15.00;
  });

  readonly tax = computed(() => {
    // Standard flat tax rate or percentage (let's do $15.00 flat or 8% of subtotal)
    const sub = this.subtotal();
    return sub === 0 ? 0 : Number((sub * 0.08).toFixed(2));
  });

  readonly total = computed(() =>
    this.subtotal() + this.shipping() + this.tax()
  );

  constructor() {
    // Load from localStorage
    try {
      const saved = localStorage.getItem('velocity_cart');
      if (saved) {
        this.cartItems.set(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error reading cart from localStorage', e);
    }

    // Effect to persist to localStorage when cartItems change
    effect(() => {
      try {
        localStorage.setItem('velocity_cart', JSON.stringify(this.cartItems()));
      } catch (e) {
        console.error('Error saving cart to localStorage', e);
      }
    });
  }

  addToCart(product: Product, quantity: number = 1, color: string, size: number) {
    const id = `${product.id}-${size}-${color.replace(/\s+/g, '').toLowerCase()}`;
    const itemsList = this.cartItems();
    const existingIndex = itemsList.findIndex((item) => item.id === id);

    if (existingIndex > -1) {
      const updated = [...itemsList];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity,
      };
      this.cartItems.set(updated);
    } else {
      this.cartItems.set([
        ...itemsList,
        {
          id,
          product,
          quantity,
          selectedColor: color,
          selectedSize: size,
        },
      ]);
    }
  }

  updateQuantity(id: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(id);
      return;
    }
    const updated = this.cartItems().map((item) =>
      item.id === id ? { ...item, quantity } : item
    );
    this.cartItems.set(updated);
  }

  removeFromCart(id: string) {
    const filtered = this.cartItems().filter((item) => item.id !== id);
    this.cartItems.set(filtered);
  }

  clearCart() {
    this.cartItems.set([]);
  }
}
