import { Component } from '@angular/core';

@Component({
  selector: 'app-homepage',
  imports: [],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  offers = [
    { title: 'Summer Gaming Laptop', price: '$1200', img: 'https://placehold.co/400x300/orange/white?text=Gaming+Laptop' },
    { title: 'Wireless Headphones', price: '$150', img: 'https://placehold.co/400x300/green/white?text=Headphones' },
    { title: 'Mechanical Keyboard', price: '$90', img: 'https://placehold.co/400x300/black/white?text=Keyboard' },
    { title: 'Ergonomic Mouse', price: '$60', img: 'https://placehold.co/400x300/orange/white?text=Mouse' }
  ];
}
