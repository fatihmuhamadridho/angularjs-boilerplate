import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { BASE_API_URL } from '../../../common/configs/base.config';
import { ProductRepository } from '../domain/product.repository';
import { ProductDataProps, ProductRequest } from '../domain/product.interface';

@Injectable({ providedIn: 'root' })
export class ProductRepositoryImpl implements ProductRepository {
  private readonly http = inject(HttpClient);

  async getProducts(params?: ProductRequest): Promise<ProductDataProps[]> {
    let httpParams = new HttpParams();

    if (params?.limit) httpParams = httpParams.set('limit', params.limit);
    if (params?.page) httpParams = httpParams.set('page', params.page);
    if (params?.name) httpParams = httpParams.set('name', params.name);

    const response = await firstValueFrom(
      this.http.get<ProductDataProps[] | { products?: ProductDataProps[] }>(`${BASE_API_URL}/products`, {
        params: httpParams,
      })
    );

    if (Array.isArray(response)) {
      return response;
    }

    return response.products ?? [];
  }
}
