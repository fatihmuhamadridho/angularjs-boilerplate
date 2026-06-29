export interface ProductRequest {
  limit?: number;
  page?: number;
  name?: string;
  orderBy?: 'name' | 'price' | 'discount';
  sort?: 'ASC' | 'DESC';
  priceFrom?: number;
  priceTo?: number;
  categoryName?: string;
  categoryId?: string;
}

export interface ProductMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface ProductDataProps {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  image?: string;
  images: string[];
  thumbnail: string;
}

export interface ProductResult {
  data: ProductDataProps[];
  meta: ProductMeta;
}
