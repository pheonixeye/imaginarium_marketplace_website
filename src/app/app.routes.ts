import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router, ActivatedRouteSnapshot } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'en', pathMatch: 'full' },
  {
    path: ':lang',
    canActivate: [(route: ActivatedRouteSnapshot) => {
      const lang = route.paramMap.get('lang');
      if (lang === 'en' || lang === 'ar') {
        return true;
      }
      return inject(Router).createUrlTree(['/en']);
    }],
    children: [
      { path: '', loadComponent: () => import('./pages/homepage/homepage').then(c => c.Homepage) },
      { path: 'categories', loadComponent: () => import('./pages/categories/categories').then(c => c.Categories) },
      { path: 'products', loadComponent: () => import('./pages/products/products').then(c => c.Products) },
      { path: 'products/:id', loadComponent: () => import('./pages/product-details/product-details').then(c => c.ProductDetails) },
      { path: 'cart', loadComponent: () => import('./pages/cart/cart').then(c => c.Cart) },
      { path: 'wishlist', loadComponent: () => import('./pages/wishlist/wishlist').then(c => c.Wishlist) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile').then(c => c.Profile) },
      { path: 'orders', canActivate: [authGuard], loadComponent: () => import('./pages/previous-orders/previous-orders').then(c => c.PreviousOrders) },
      { path: 'tracking/:id', canActivate: [authGuard], loadComponent: () => import('./pages/order-tracking/order-tracking').then(c => c.OrderTracking) },
      { path: 'vendor', canActivate: [authGuard], loadComponent: () => import('./pages/vendor-dashboard/vendor-dashboard').then(c => c.VendorDashboard) }
    ]
  },
  { path: '**', redirectTo: 'en' }
];
