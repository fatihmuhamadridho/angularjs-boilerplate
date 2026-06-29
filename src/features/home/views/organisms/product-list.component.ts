import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardView } from '../interfaces/product.interface';
import { ProductGridComponent } from '../molecules/product-grid.component';
import { ProductPaginationComponent } from '../molecules/product-pagination.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductGridComponent, ProductPaginationComponent],
  templateUrl: './product-list.component.html',
  styles: [`
    .section{display:flex;flex-direction:column;gap:1.5rem}
    .intro{display:flex;flex-direction:column;gap:.25rem}
    .eyebrow{margin:0;color:#71717a;font-weight:700;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase}
    .title{margin:0;color:#f8fafc;font-size:clamp(2rem,2.5vw,2.75rem);line-height:1}
    .description{margin:0;max-width:48rem;color:#a1a1aa;line-height:1.75}
    .error,.pagination-card{border:1px solid rgba(255,255,255,.1);background:#171717;border-radius:1rem;padding:1rem}
    .error strong{display:block;color:#f8fafc}.error p{margin:.25rem 0 0;color:#a1a1aa}
  `]
})
export class ProductListComponent {
  @Input() products: ProductCardView[] = [];
  @Input() isLoading = false;
  @Input() isFetching = false;
  @Input() isError = false;
  @Input() errorMessage = '';
  @Input() currentPage = 1;
  @Input() totalPages = 0;
  @Input() totalItems = 0;
  @Output() onPageChange = new EventEmitter<number>();
}
