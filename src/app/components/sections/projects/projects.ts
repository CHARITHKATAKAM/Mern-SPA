import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { projects } from '../../../data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section-padding">
      <div class="container-pro">
        <div class="flex-between" style="margin-bottom: 60px; align-items: flex-end;">
          <div>
            <span class="tag-line">WORK SAMPLES</span>
            <h2 style="font-size: 3.5rem;">Selected <span class="text-gradient">Innovations</span></h2>
          </div>
          <a href="https://github.com" target="_blank" class="nav-link" style="margin-bottom: 12px; border-bottom: 1px solid var(--accent-color);">VIEW ALL ON GITHUB</a>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 40px;">
          <div *ngFor="let p of projects" class="card-pro" style="padding: 0; overflow: hidden; display: flex; flex-direction: column;">
            <div style="height: 280px; background: #070b1a; display: flex; align-items: center; justify-content: center; font-size: 80px;">
              🚀
            </div>
            
            <div style="padding: 40px; flex-grow: 1;">
              <h3 style="font-size: 1.75rem; margin-bottom: 16px;">{{ p.title }}</h3>
              <p style="color: var(--text-secondary); margin-bottom: 32px; font-size: 1rem;">{{ p.description }}</p>
              
              <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 40px;">
                <span *ngFor="let t of p.tech" 
                      style="font-size: 0.65rem; padding: 4px 12px; background: rgba(124, 58, 237, 0.1); color: var(--accent-color); border-radius: 4px; font-weight: 700; border: 1px solid rgba(124, 58, 237, 0.2);">
                  {{ t }}
                </span>
              </div>

              <a [href]="p.link" class="btn-pro btn-outline-pro" style="width: 100%;">EXPLORE CASE STUDY</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ProjectsComponent {
  projects = projects;
}
