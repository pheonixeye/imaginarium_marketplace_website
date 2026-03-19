import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-previous-orders',
  imports: [RouterLink],
  templateUrl: './previous-orders.html',
  styleUrl: './previous-orders.css',
})
export class PreviousOrders {
  orders = [
    { id: 'ORD-1234', date: 'Oct 12, 2025', total: '$140.00', status: 'Delivered', items: 2 },
    { id: 'ORD-5678', date: 'Nov 04, 2025', total: '$899.99', status: 'In Transit', items: 1 }
  ];
}
