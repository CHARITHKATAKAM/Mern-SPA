import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { personal } from '../../../data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="main-nav" [class.scrolled]="isScrolled">
      <div class="container-pro flex-between" style="height: 100%;">
        <a href="#" class="logo">
          {{ initials }}<span style="color: var(--accent-color)">.</span>
        </a>

        <div class="nav-links-wrap">
          <a *ngFor="let link of links" [href]="link.href" class="nav-link">
            // {{ link.label }}
          </a>
          <a href="#contact" class="btn-pro btn-solid" style="padding: 10px 24px; font-size: 0.75rem;">
            HIRE ME
          </a>
        </div>

        <!-- Mobile Icon (Placeholder) -->
        <div class="md:hidden" style="color: white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent implements OnInit, OnDestroy {
  isScrolled = false;
  initials = personal.name.split(' ').map(n => n[0]).join('').toUpperCase();
  
  links = [
    { label: 'home', href: '#hero' },
    { label: 'about', href: '#about' },
    { label: 'skills', href: '#skills' },
    { label: 'projects', href: '#projects' },
  ];

  private scrollListener = () => {
    this.isScrolled = window.scrollY > 50;
  };

  ngOnInit() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', this.scrollListener);
    }
  }

  ngOnDestroy() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }
}
