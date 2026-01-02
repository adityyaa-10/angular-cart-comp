import { Component } from '@angular/core';
import { Cartcomp } from './cartcomp/cartcomp';
import { Productlist } from './productlist/productlist';

@Component({
  selector: 'app-root',
  imports: [Cartcomp, Productlist],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
})
export class App {
  title = 'E-Commerce Store';
}
