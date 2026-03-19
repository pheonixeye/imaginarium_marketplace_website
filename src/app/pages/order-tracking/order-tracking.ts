import { Component } from '@angular/core';

@Component({
  selector: 'app-order-tracking',
  imports: [],
  templateUrl: './order-tracking.html',
  styleUrl: './order-tracking.css',
})
export class OrderTracking {
  progress = 2; // Step 2 (0-indexed = Shipped)
  
  steps = [
    { label: 'Order Received', desc: 'Your order has been confirmed.' },
    { label: 'Processing', desc: 'We are preparing your items.' },
    { label: 'Shipped', desc: 'Your package is on the way!' },
    { label: 'Delivered', desc: 'Package arrived at your address.' }
  ];
}
