// ─────────────────────────────────────────────────────────────────────────────
//  Catalog Data
//  Static JSON-like data that mirrors the shape you would receive from the API.
//  To migrate to a real API, replace the exported constant with an HTTP call
//  inside CatalogService (see catalog.service.ts).
// ─────────────────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;          // base price in EGP (or your currency)
  discountPrice?: number; // optional sale price
  images: string[];       // ordered list of image URLs
  categoryId: string;
  vendorId: string;
  stock: number;
  rating: number;         // 0–5
  reviewCount: number;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  image: string;          // cover image URL
  icon: string;           // icon name / SVG path / emoji fallback
  parentId?: string;      // null / undefined → top-level category
  products: Product[];
}

export interface Catalog {
  categories: Category[];
}

// ─────────────────────────────────────────────────────────────────────────────
//  Static data – replace / remove once hooked up to a real API
// ─────────────────────────────────────────────────────────────────────────────
export const CATALOG_DATA: Catalog = {
  categories: [
    {
      id: 'cat-electronics',
      name: 'Electronics',
      nameAr: 'إلكترونيات',
      description: 'Gadgets, devices and everything tech.',
      descriptionAr: 'الأجهزة والتقنيات الحديثة.',
      image: '/assets/images/categories/electronics.jpg',
      icon: '💻',
      products: [
        {
          id: 'prod-001',
          name: 'Wireless Noise-Cancelling Headphones',
          nameAr: 'سماعات لاسلكية بخاصية إلغاء الضوضاء',
          description: 'Premium over-ear headphones with 30-hour battery life.',
          descriptionAr: 'سماعات مميزة تعمل 30 ساعة بدون شحن.',
          price: 2499,
          discountPrice: 1999,
          images: [
            '/assets/images/products/headphones-1.jpg',
            '/assets/images/products/headphones-2.jpg',
          ],
          categoryId: 'cat-electronics',
          vendorId: 'vendor-001',
          stock: 45,
          rating: 4.7,
          reviewCount: 312,
          tags: ['audio', 'wireless', 'headphones'],
          isFeatured: true,
        },
        {
          id: 'prod-002',
          name: 'Smart Watch Pro',
          nameAr: 'ساعة ذكية برو',
          description: 'Track fitness, notifications and more from your wrist.',
          descriptionAr: 'تابع لياقتك وإشعاراتك من معصمك.',
          price: 3200,
          images: ['/assets/images/products/smartwatch-1.jpg'],
          categoryId: 'cat-electronics',
          vendorId: 'vendor-002',
          stock: 20,
          rating: 4.4,
          reviewCount: 188,
          tags: ['wearable', 'fitness', 'smartwatch'],
          isNew: true,
        },
        {
          id: 'prod-003',
          name: '4K Portable Projector',
          nameAr: 'بروجيكتور محمول 4K',
          description: 'Cinema-quality projection anywhere you go.',
          descriptionAr: 'عرض بجودة سينما في أي مكان.',
          price: 5800,
          discountPrice: 4999,
          images: ['/assets/images/products/projector-1.jpg'],
          categoryId: 'cat-electronics',
          vendorId: 'vendor-001',
          stock: 12,
          rating: 4.2,
          reviewCount: 74,
          tags: ['projector', '4k', 'home-theater'],
        },
      ],
    },

    {
      id: 'cat-fashion',
      name: 'Fashion',
      nameAr: 'أزياء',
      description: 'Clothing, shoes and accessories for every style.',
      descriptionAr: 'ملابس وأحذية وإكسسوارات لكل ذوق.',
      image: '/assets/images/categories/fashion.jpg',
      icon: '👗',
      products: [
        {
          id: 'prod-010',
          name: 'Classic Leather Jacket',
          nameAr: 'جاكيت جلد كلاسيك',
          description: 'Genuine leather jacket with a timeless silhouette.',
          descriptionAr: 'جاكيت جلد طبيعي بتصميم خالد.',
          price: 1850,
          images: ['/assets/images/products/leather-jacket-1.jpg'],
          categoryId: 'cat-fashion',
          vendorId: 'vendor-003',
          stock: 30,
          rating: 4.6,
          reviewCount: 210,
          tags: ['jacket', 'leather', 'men'],
          isFeatured: true,
        },
        {
          id: 'prod-011',
          name: 'Linen Summer Dress',
          nameAr: 'فستان كتان صيفي',
          description: 'Light and breathable dress perfect for warm days.',
          descriptionAr: 'فستان خفيف ومريح في الأيام الحارة.',
          price: 650,
          discountPrice: 499,
          images: ['/assets/images/products/linen-dress-1.jpg'],
          categoryId: 'cat-fashion',
          vendorId: 'vendor-003',
          stock: 60,
          rating: 4.3,
          reviewCount: 95,
          tags: ['dress', 'linen', 'women', 'summer'],
          isNew: true,
        },
      ],
    },

    {
      id: 'cat-home',
      name: 'Home & Living',
      nameAr: 'المنزل والمعيشة',
      description: 'Furniture, décor and everything to make your space beautiful.',
      descriptionAr: 'أثاث وديكور لتجميل مساحتك.',
      image: '/assets/images/categories/home.jpg',
      icon: '🏠',
      products: [
        {
          id: 'prod-020',
          name: 'Ergonomic Office Chair',
          nameAr: 'كرسي مكتب مريح',
          description: 'Full lumbar support for long working hours.',
          descriptionAr: 'دعم كامل للظهر لساعات عمل طويلة.',
          price: 3500,
          discountPrice: 2999,
          images: ['/assets/images/products/office-chair-1.jpg'],
          categoryId: 'cat-home',
          vendorId: 'vendor-004',
          stock: 18,
          rating: 4.8,
          reviewCount: 430,
          tags: ['chair', 'office', 'ergonomic'],
          isFeatured: true,
        },
        {
          id: 'prod-021',
          name: 'Ceramic Vase Set (3 pcs)',
          nameAr: 'طقم مزهريات سيراميك (3 قطع)',
          description: 'Handcrafted ceramic vases in complementary sizes.',
          descriptionAr: 'مزهريات سيراميك يدوية الصنع بأحجام متتالية.',
          price: 420,
          images: ['/assets/images/products/vase-set-1.jpg'],
          categoryId: 'cat-home',
          vendorId: 'vendor-005',
          stock: 80,
          rating: 4.5,
          reviewCount: 156,
          tags: ['vase', 'ceramic', 'decor'],
          isNew: true,
        },
      ],
    },

    {
      id: 'cat-books',
      name: 'Books & Stationery',
      nameAr: 'كتب وقرطاسية',
      description: 'Physical books, e-books and office supplies.',
      descriptionAr: 'كتب ورقية وإلكترونية وأدوات مكتبية.',
      image: '/assets/images/categories/books.jpg',
      icon: '📚',
      products: [
        {
          id: 'prod-030',
          name: 'The Design of Everyday Things',
          nameAr: 'تصميم الأشياء اليومية',
          description: 'A landmark book on usability and human-centered design.',
          descriptionAr: 'كتاب مرجعي في قابلية الاستخدام والتصميم الإنساني.',
          price: 280,
          images: ['/assets/images/products/book-design-1.jpg'],
          categoryId: 'cat-books',
          vendorId: 'vendor-006',
          stock: 200,
          rating: 4.9,
          reviewCount: 880,
          tags: ['book', 'design', 'ux'],
        },
        {
          id: 'prod-031',
          name: 'Premium Bullet Journal',
          nameAr: 'مفكرة بوليت جورنال فاخرة',
          description: 'Dot-grid notebook with 200gsm paper and lay-flat binding.',
          descriptionAr: 'مفكرة شبكية بورق 200 جرام وتجليد مسطح.',
          price: 350,
          discountPrice: 299,
          images: ['/assets/images/products/bullet-journal-1.jpg'],
          categoryId: 'cat-books',
          vendorId: 'vendor-006',
          stock: 150,
          rating: 4.6,
          reviewCount: 342,
          tags: ['journal', 'stationery', 'notebook'],
          isNew: true,
        },
      ],
    },
  ],
};
