import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = [
    { id: 1, title: 'Summer Gaming Laptop', price: '$1200.00', vendor: 'TechStore', img: 'https://placehold.co/300x200/orange/white?text=Laptop' },
    { id: 2, title: 'Wireless Headphones', price: '$150.00', vendor: 'AudioTech', img: 'https://placehold.co/300x200/green/white?text=Audio' },
    { id: 3, title: 'Mechanical Keyboard', price: '$90.00', vendor: 'KeyStore', img: 'https://placehold.co/300x200/black/white?text=Keyboard' },
    { id: 4, title: 'Ergonomic Mouse', price: '$60.00', vendor: 'TechStore', img: 'https://placehold.co/300x200/orange/white?text=Mouse' }
  ];
  
  categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports'];
  filtersOpen = false;
}
