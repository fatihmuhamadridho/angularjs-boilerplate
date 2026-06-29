import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-pagination.component.html',
  styles: [`
    .root{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:1rem 1.25rem;border-radius:1rem;border:1px solid rgba(255,255,255,.08);background:#171717;color:#a1a1aa}
    .controls{display:flex;flex-wrap:wrap;gap:.5rem}
    button{border:1px solid rgba(255,255,255,.08);background:#1f1f1f;color:#d4d4d8;border-radius:.75rem;min-width:2.25rem;height:2.25rem;font-weight:600}
    button.active{background:#2563eb;color:#fff}
  `]
})
export class ProductPaginationComponent {
  @Input() currentPage = 1;
  @Input() totalPages = 0;
  @Input() totalItems = 0;
  @Input() isFetching = false;
  @Output() onPageChange = new EventEmitter<number>();

  get pages() {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}
