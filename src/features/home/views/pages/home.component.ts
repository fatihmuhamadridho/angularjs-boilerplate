import { Component, inject, signal } from '@angular/core';
import { ProductController } from '../../infrastructure/product.controller';
import { ProductCardView } from '../interfaces/product.interface';
import { ProductResult } from '../../domain/product.interface';
import { HomeTemplateComponent } from '../templates/home-template.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HomeTemplateComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly productController = inject(ProductController);

  readonly products = signal<ProductCardView[]>([]);
  readonly isLoading = signal(true);
  readonly isFetching = signal(false);
  readonly isError = signal(false);
  readonly errorMessage = signal('');
  readonly currentPage = signal(1);
  readonly totalPages = signal(0);
  readonly totalItems = signal(0);

  constructor() {
    void this.loadProducts();
  }

  async loadProducts() {
    try {
      this.isLoading.set(true);
      const result: ProductResult = await this.productController.getProducts({ limit: 12, page: this.currentPage() });
      this.products.set(
        result.data.map((product: ProductResult['data'][number]) => ({
          id: product.id,
          title: product.title,
          description: product.description,
          category: product.category,
          price: product.price,
          stock: product.stock,
          thumbnail: product.thumbnail,
          images: product.images,
        }))
      );
      this.totalPages.set(result.meta.totalPages);
      this.totalItems.set(result.meta.totalItems);
      this.isError.set(false);
      this.errorMessage.set('');
    } catch (error) {
      this.isError.set(true);
      this.errorMessage.set(error instanceof Error ? error.message : 'Unknown error');
    } finally {
      this.isLoading.set(false);
    }
  }
}
