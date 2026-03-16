import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer style="padding: 60px 0; border-top: 1px solid var(--border-color); background: var(--bg-color);">
      <div class="container-pro flex-between" style="flex-wrap: wrap; gap: 24px;">
        <div style="font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.25rem;">
           KC<span style="color: var(--accent-color)">.</span>
        </div>
        
        <div style="color: var(--text-secondary); font-size: 0.875rem; font-family: monospace;">
          © 2026 / DESIGNED & DEVELOPED WITH PRECISION
        </div>

        <div style="display: flex; gap: 24px;">
          <div style="width: 12px; height: 12px; background: var(--accent-color); border-radius: 50%;"></div>
          <div style="width: 12px; height: 12px; background: var(--secondary-color); border-radius: 50%;"></div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
