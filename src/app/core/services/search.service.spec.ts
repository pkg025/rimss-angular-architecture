import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { SearchService } from './search.service';
import { Product, ProductFilter } from '../models/product.model';

const mockProducts: Product[] = [
  {
    id: 1, name: 'Merino Wool Sweater', category: 'Sweaters', price: 295,
    discountPercent: 20, color: 'Navy', colors: ['Navy', 'Cream'],
    sizes: ['S', 'M', 'L'], description: '', imageUrl: '', rating: 4.8, inStock: true, isNew: false,
  },
  {
    id: 2, name: 'Corduroy Trousers', category: 'Trousers', price: 195,
    discountPercent: 0, color: 'Burgundy', colors: ['Burgundy', 'Navy'],
    sizes: ['30', '32', '34'], description: '', imageUrl: '', rating: 4.6, inStock: true, isNew: false,
  },
  {
    id: 3, name: 'Cashmere Roll-Neck', category: 'Sweaters', price: 425,
    discountPercent: 0, color: 'Camel', colors: ['Camel', 'Charcoal'],
    sizes: ['XS', 'S', 'M'], description: '', imageUrl: '', rating: 5.0, inStock: true, isNew: true,
  },
];

const emptyFilter: ProductFilter = {
  query: '', category: '', minPrice: 0, maxPrice: 1000, discounted: false, color: '',
};

describe('SearchService (business layer)', () => {
  let service: SearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withXhr())],
    });
    service = TestBed.inject(SearchService);
  });

  describe('filterProducts', () => {
    it('filters products by text query (case-insensitive)', () => {
      const result = service.filterProducts(mockProducts, { ...emptyFilter, query: 'sweater' });
      expect(result.length).toBe(2);
      expect(result.every(p => p.category === 'Sweaters')).toBe(true);
    });

    it('returns only discounted products when discounted=true', () => {
      const result = service.filterProducts(mockProducts, { ...emptyFilter, discounted: true });
      expect(result.length).toBe(1);
      expect(result[0].id).toBe(1);
      expect(result[0].discountPercent).toBeGreaterThan(0);
    });

    it('filters by category', () => {
      const result = service.filterProducts(mockProducts, { ...emptyFilter, category: 'Trousers' });
      expect(result.length).toBe(1);
      expect(result[0].name).toBe('Corduroy Trousers');
    });

    it('filters by max price using the discounted price', () => {
      // Merino discounted = £236, Corduroy = £195, Cashmere = £425
      const result = service.filterProducts(mockProducts, { ...emptyFilter, maxPrice: 200 });
      expect(result.length).toBe(1);
      expect(result[0].id).toBe(2);
    });

    it('returns all products when no filters are applied', () => {
      const result = service.filterProducts(mockProducts, emptyFilter);
      expect(result.length).toBe(3);
    });

    it('filters by colour', () => {
      const result = service.filterProducts(mockProducts, { ...emptyFilter, color: 'Camel' });
      expect(result.length).toBe(1);
      expect(result[0].name).toBe('Cashmere Roll-Neck');
    });
  });

  describe('getCategories', () => {
    it('returns unique, sorted categories', () => {
      expect(service.getCategories(mockProducts)).toEqual(['Sweaters', 'Trousers']);
    });
  });
});
