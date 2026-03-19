import { Component } from '@angular/core';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  product = {
    title: 'Summer Gaming Laptop',
    vendor: 'TechStore',
    price: '$1200.00',
    originalPrice: '$1500.00',
    description: 'High performance gaming laptop with latest generation graphics card and processor. Enjoy ultra-smooth gameplay and fast rendering times.',
    specs: [
      { label: 'Processor', value: 'Intel Core i9' },
      { label: 'RAM', value: '32GB DDR5' },
      { label: 'Storage', value: '1TB NVMe SSD' },
      { label: 'Display', value: '15.6" 144Hz IPS' }
    ]
  };

  images = [
    'https://placehold.co/600x400/orange/white?text=Main+Image',
    'https://placehold.co/600x400/green/white?text=Side+Angle',
    'https://placehold.co/600x400/black/white?text=Back+Ports'
  ];

  selectedImage = this.images[0];
}
