import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

import { Catalog, Category, Product, CATALOG_DATA } from '../data/catalog.data';

// ─────────────────────────────────────────────────────────────────────────────
//  CatalogService
//
//  Currently returns static data from catalog.data.ts.
//
//  ►  TO SWITCH TO A REAL API:
//     1. Set USE_API = true  (or read from environment.ts).
//     2. Set API_BASE_URL to your backend root.
//     3. The three public methods already return Observables – nothing else
//        needs to change in the rest of the app.
// ─────────────────────────────────────────────────────────────────────────────

const USE_API = false;                          // ← flip to true when ready
const API_BASE_URL = '/api/v1';                 // ← set your API base URL

@Injectable({ providedIn: 'root' })
export class CatalogService {

  // ─── Internal signal state ──────────────────────────────────────────────
  private readonly _catalog = signal<Catalog>(CATALOG_DATA);

  // ─── Public derived signals ──────────────────────────────────────────────
  readonly categories = computed(() => this._catalog().categories);

  /** Flat list of ALL products across every category. */
  readonly allProducts = computed(() =>
    this._catalog().categories.flatMap(c => c.products)
  );

  /** Featured products only. */
  readonly featuredProducts = computed(() =>
    this.allProducts().filter(p => p.isFeatured)
  );

  /** Products marked as new. */
  readonly newArrivals = computed(() =>
    this.allProducts().filter(p => p.isNew)
  );

  constructor(private http: HttpClient) {}

  // ─── Public API ──────────────────────────────────────────────────────────

  /** Returns all categories (with their nested products). */
  getCategories(): Observable<Category[]> {
    if (USE_API) {
      return this.http
        .get<Catalog>(`${API_BASE_URL}/categories`)
        .pipe(tap(catalog => this._catalog.set(catalog)));
    }
    // Static fallback
    return of(this._catalog().categories);
  }

  /** Returns a single category by id. */
  getCategoryById(id: string): Observable<Category | undefined> {
    if (USE_API) {
      return this.http.get<Category>(`${API_BASE_URL}/categories/${id}`);
    }
    return of(this._catalog().categories.find(c => c.id === id));
  }

  /** Returns all products (optionally filtered by category id). */
  getProducts(categoryId?: string): Observable<Product[]> {
    if (USE_API) {
      const params = categoryId ? `?categoryId=${categoryId}` : '';
      return this.http.get<Product[]>(`${API_BASE_URL}/products${params}`);
    }
    const all = this.allProducts();
    return of(categoryId ? all.filter(p => p.categoryId === categoryId) : all);
  }

  /** Returns a single product by id. */
  getProductById(id: string): Observable<Product | undefined> {
    if (USE_API) {
      return this.http.get<Product>(`${API_BASE_URL}/products/${id}`);
    }
    return of(this.allProducts().find(p => p.id === id));
  }

  /** Returns products matching a search query (name / tags). */
  searchProducts(query: string): Observable<Product[]> {
    const q = query.toLowerCase();
    if (USE_API) {
      return this.http.get<Product[]>(`${API_BASE_URL}/products/search?q=${encodeURIComponent(q)}`);
    }
    return of(
      this.allProducts().filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.nameAr.includes(q) ||
          p.tags.some(t => t.includes(q))
      )
    );
  }
}
