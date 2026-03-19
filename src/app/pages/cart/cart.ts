import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartItems = [
    { id: 1, title: 'Summer Gaming Laptop', price: 1200, quantity: 1, img: 'https://placehold.co/100x100/orange/white?text=Laptop' },
    { id: 2, title: 'Wireless Headphones', price: 150, quantity: 2, img: 'https://placehold.co/100x100/green/white?text=Audio' }
  ];

  get subtotal() {
    return this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}
