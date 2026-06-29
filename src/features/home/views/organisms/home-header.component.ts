import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-home-header',
  standalone: true,
  templateUrl: './home-header.component.html',
  styles: [`
    .header{border-bottom:1px solid rgba(255,255,255,.1);background:rgba(10,10,10,.85);backdrop-filter:blur(12px)}
    .inner{max-width:80rem;margin:0 auto;padding:1rem 1.5rem;display:flex;justify-content:space-between;gap:1rem;align-items:center}
    .title{margin:0;font-size:1.1rem;color:#f8fafc}.subtitle{margin:.25rem 0 0;color:#71717a;font-size:.8rem}
    .user{display:flex;align-items:center;gap:.75rem}.avatar{width:2.5rem;height:2.5rem;border-radius:999px;background:#1f2937;display:grid;place-items:center;color:#fff;font-weight:700}
    .user-stack{display:flex;flex-direction:column;text-align:right}.user-stack span{color:#71717a;font-size:.75rem}
  `]
})
export class HomeHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() userName = '';
  @Input() userRole = '';
  @Input() avatarLabel = '';
}
