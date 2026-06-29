import { Injectable } from '@angular/core';
import { GetProductsUseCase } from '../domain/product.usecase';
import { ProductRequest, ProductResult } from '../domain/product.interface';
import { ProductRepositoryImpl } from './product.repository.impl';

@Injectable({ providedIn: 'root' })
export class ProductController {
  constructor(private readonly productRepositoryImpl: ProductRepositoryImpl) {}

  getProducts(params?: ProductRequest): Promise<ProductResult> {
    return new GetProductsUseCase(this.productRepositoryImpl).execute(params);
  }
}
