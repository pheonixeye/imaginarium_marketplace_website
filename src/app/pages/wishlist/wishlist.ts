import { Component } from '@angular/core';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
  wishlistItems = [
    { id: 1, title: 'Summer Gaming Laptop', price: '$1200.00', img: 'https://placehold.co/300x300/orange/white?text=Laptop' },
    { id: 2, title: 'Wireless Headphones', price: '$150.00', img: 'https://placehold.co/300x300/green/white?text=Audio' }
  ];
}
