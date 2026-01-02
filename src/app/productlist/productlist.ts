import { Component, OnInit } from '@angular/core';
import { Productitem } from '../productitem/productitem';
import { Product, PRODUCTS } from '../products';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productlist',
  imports: [Productitem, CommonModule],
  templateUrl: './productlist.html',
  styleUrl: './productlist.css',
  standalone: true,
})
export class Productlist implements OnInit {
  products: Product[] = [];

  ngOnInit(): void {
    this.products = PRODUCTS;
  }
}
