import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Category {
  id: string;
  name: string;
  subcategories?: Category[];
  expanded?: boolean;
}

@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  categories = signal<Category[]>([
    {
      id: '1', name: 'Electronics',
      subcategories: [
        {
          id: '1-1', name: 'Computers & Accessories',
          subcategories: [
            {
              id: '1-1-1', name: 'Laptops',
              subcategories: [
                { id: '1-1-1-1', name: 'Gaming Laptops' },
                { id: '1-1-1-2', name: 'Business Laptops' }
              ]
            },
            {
              id: '1-1-2', name: 'Desktops',
              subcategories: [
                { id: '1-1-2-1', name: 'Gaming Desktops' },
                { id: '1-1-2-2', name: 'All-in-ones' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: '2', name: 'Fashion',
      subcategories: [
        {
          id: '2-1', name: 'Men\'s Clothing',
          subcategories: [
            {
              id: '2-1-1', name: 'Shirts',
              subcategories: [
                { id: '2-1-1-1', name: 'T-Shirts' },
                { id: '2-1-1-2', name: 'Polo Shirts' }
              ]
            }
          ]
        }
      ]
    }
  ]);

  toggleNode(node: Category, event: Event) {
    event.stopPropagation();
    node.expanded = !node.expanded;
  }
}
