import { Component } from '@angular/core';

@Component({
  selector: 'app-product-card-skeleton',
  standalone: true,
  templateUrl: './product-card-skeleton.component.html',
  styles: [`
    .card{height:100%;border:1px solid rgba(255,255,255,.1);background:#171717;border-radius:1.25rem;padding:1rem;min-height:24.5rem}
    .media{height:12rem;border-radius:.9rem;background:#0a0a0a;border:1px solid rgba(255,255,255,.05)}
    .meta{display:grid;gap:.5rem;margin-top:1rem;min-height:6.5rem}
    .meta-row{display:flex;justify-content:space-between;gap:.5rem}
    .line,.badge,.price,.stock,.media{position:relative;overflow:hidden}
    .line{height:.85rem;border-radius:999px;background:#262626}
    .line-short{width:78%}.line-mid{width:58%}.line-wide{width:95%}.line-full{width:100%}
    .badge{width:5.75rem;height:1.375rem;border-radius:999px;background:#1e293b}
    .footer{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:1rem}
    .price{width:5rem;height:1rem;border-radius:999px;background:#262626}.stock{width:3rem;height:.85rem;border-radius:999px;background:#262626}
    .pulse::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent);animation:pulse-slide 1.5s infinite}
    @keyframes pulse-slide{100%{transform:translateX(100%)}}
  `]
})
export class ProductCardSkeletonComponent {}
