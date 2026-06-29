import { Component, Input } from '@angular/core';
import { ProductCardView } from '../interfaces/product.interface';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.component.html',
  styles: [`
    .card{height:100%;border:1px solid rgba(255,255,255,.1);background:#171717;border-radius:1.25rem;padding:1rem;min-height:24.5rem;color:#f8fafc}
    .media{height:12rem;border-radius:.9rem;overflow:hidden;background:#0a0a0a;border:1px solid rgba(255,255,255,.05)}
    img{width:100%;height:100%;object-fit:cover;display:block}
    .meta{display:grid;gap:.5rem;margin-top:1rem}
    .meta-row{display:flex;justify-content:space-between;gap:.5rem;align-items:flex-start}
    .title{margin:0;font-size:1rem;line-height:1.35}
    .category{font-size:.68rem;font-weight:700;text-transform:uppercase;background:#1d4ed8;color:#eff6ff;padding:.25rem .55rem;border-radius:999px;white-space:nowrap}
    .description{margin:0;color:#a1a1aa;font-size:.92rem;line-height:1.6}
    .footer{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:1rem}
    .price{font-size:1rem}
    .stock{font-size:.75rem;color:#71717a}
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: ProductCardView;
}
