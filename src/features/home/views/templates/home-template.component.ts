import { Component, Input } from '@angular/core';
import { ProductCardView } from '../interfaces/product.interface';
import { HomeHeaderComponent } from '../organisms/home-header.component';
import { ProductListComponent } from '../organisms/product-list.component';

@Component({
  selector: 'app-home-template',
  standalone: true,
  imports: [HomeHeaderComponent, ProductListComponent],
  templateUrl: './home-template.component.html',
  styleUrl: './home-template.component.css',
})
export class HomeTemplateComponent {
  @Input() products: ProductCardView[] = [];
  @Input() isLoading = false;
  @Input() isFetching = false;
  @Input() isError = false;
  @Input() errorMessage = '';
  @Input() currentPage = 1;
  @Input() totalPages = 0;
  @Input() totalItems = 0;
}
