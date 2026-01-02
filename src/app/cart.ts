import { Injectable, signal } from '@angular/core';
import { Product } from './products';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private items = signal<Product[]>([]);

  additem(product: Product): void {
    this.items.update((items) => [...items, product]);
  }

  getAllItems(): Product[] {
    return this.items();
  }

  getItemsSignal() {
    return this.items;
  }

  getItemCount(): number {
    return this.items().length;
  }

  clearCart(): void {
    this.items.set([]);
  }
}
