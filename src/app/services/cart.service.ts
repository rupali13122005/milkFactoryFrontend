import { Injectable } from '@angular/core';
import { CartItem, MilkProduct } from '../models/dairy.models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'sakas_cart';
  private discountPercent = 0;
  private appliedCoupon = '';

  getItems(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private saveItems(items: CartItem[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  addToCart(product: MilkProduct) {
    const items = this.getItems();
    const existing = items.find((i) => i.product.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ product, quantity: 1 });
    }
    this.saveItems(items);
  }

  updateQuantity(productName: string, delta: number) {
    const items = this.getItems();
    const idx = items.findIndex((i) => i.product.name === productName);
    if (idx > -1) {
      items[idx].quantity += delta;
      if (items[idx].quantity <= 0) {
        items.splice(idx, 1);
      }
      this.saveItems(items);
    }
  }

  removeItem(productName: string) {
    const items = this.getItems().filter((i) => i.product.name !== productName);
    this.saveItems(items);
  }

  clearCart() {
    localStorage.removeItem(this.storageKey);
    this.discountPercent = 0;
    this.appliedCoupon = '';
  }

  getCount(): number {
    return this.getItems().reduce((sum, i) => sum + i.quantity, 0);
  }

  getSubtotal(): number {
    return this.getItems().reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  applyOffer(code: string, percent: number) {
    this.appliedCoupon = code;
    this.discountPercent = percent;
  }

  getAppliedOffer() {
    return { code: this.appliedCoupon, percent: this.discountPercent };
  }

  getFinalTotal(): number {
    const sub = this.getSubtotal();
    const disc = Math.round((sub * this.discountPercent) / 100);
    return Math.max(0, sub - disc);
  }
}
