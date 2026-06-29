import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardView } from '../interfaces/product.interface';
import { ProductCardComponent } from '../atoms/product-card.component';
import { ProductCardSkeletonComponent } from '../atoms/product-card-skeleton.component';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, ProductCardSkeletonComponent],
  templateUrl: './product-grid.component.html',
  styles: [`.root{display:grid;grid-template-columns:repeat(1,minmax(0,1fr));gap:1rem}@media (min-width:640px){.root{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (min-width:1024px){.root{grid-template-columns:repeat(3,minmax(0,1fr))}}`]
})
export class ProductGridComponent {
  @Input() products: ProductCardView[] = [];
  @Input() isLoading = false;
  @Input() isFetching = false;
  skeletons = Array.from({ length: 12 });
}
