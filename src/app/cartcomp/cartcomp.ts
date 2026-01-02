import { Component, computed, inject, OnInit } from '@angular/core';
import { Cart } from '../cart';
import { Product } from '../products';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cartcomp',
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './cartcomp.html',
  styleUrl: './cartcomp.css',
  standalone: true,
})
export class Cartcomp implements OnInit {
  private cs = inject(Cart);
  cartlist = this.cs.getItemsSignal();
  totalPrice = computed(() => {
    return this.cartlist().reduce((total, item) => total + item.price, 0);
  });

  ngOnInit(): void {
    // Cart list is now reactive via signal
  }

  clearCart(): void {
    this.cs.clearCart();
  }
}
