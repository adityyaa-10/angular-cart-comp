import { Component, inject, Input } from '@angular/core';
import { Product } from '../products';
import { CurrencyPipe, DatePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { StarPipe } from '../star-pipe';
import { Cart } from '../cart';

@Component({
  selector: 'app-productitem',
  imports: [CurrencyPipe, UpperCasePipe, SlicePipe, DatePipe, StarPipe],
  templateUrl: './productitem.html',
  styleUrl: './productitem.css',
  standalone: true,
})
export class Productitem {
  @Input() item!: Product;
  deliveryDate: Date = new Date();

  cs = inject(Cart);

  getdeliveryDate(no_of_days: number): Date {
    const today = new Date();
    this.deliveryDate = new Date();
    this.deliveryDate.setDate(today.getDate() + no_of_days);
    return this.deliveryDate;
  }

  add_to_cart(): void {
    this.cs.additem(this.item);
  }
}
