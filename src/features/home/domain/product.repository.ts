import { ProductRequest, ProductDataProps } from './product.interface';

export abstract class ProductRepository {
  abstract getProducts(params?: ProductRequest): Promise<ProductDataProps[]>;
}
