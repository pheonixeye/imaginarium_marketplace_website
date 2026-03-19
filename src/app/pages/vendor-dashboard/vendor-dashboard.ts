import { Component } from '@angular/core';

@Component({
  selector: 'app-vendor-dashboard',
  imports: [],
  templateUrl: './vendor-dashboard.html',
  styleUrl: './vendor-dashboard.css',
})
export class VendorDashboard {
  stats = [
    { label: 'Total Sales', value: '$12,450' },
    { label: 'Orders Pending', value: '14' },
    { label: 'Active Listings', value: '45' }
  ];

  inventory = [
    { id: 'PROD-001', name: 'Summer Gaming Laptop', stock: 12, price: '$1200.00' },
    { id: 'PROD-002', name: 'Wireless Headphones', stock: 45, price: '$150.00' },
    { id: 'PROD-003', name: 'Mechanical Keyboard', stock: 0, price: '$90.00' }
  ];
}
