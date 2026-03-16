import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { personal } from '../../../data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section-padding">
      <div class="container-pro">
        <div class="grid-2 items-center" style="gap: 80px;">
          <div class="relative order-2 lg:order-1">
             <div class="card-pro" style="padding: 0; overflow: hidden; height: 550px;">
                <div style="width: 100%; height: 100%; background: var(--surface-color); display: flex; align-items: center; justify-content: center; font-size: 100px;">
                  🚀
                </div>
                <div style="position: absolute; bottom: 0; left: 0; width: 100%; padding: 40px; background: linear-gradient(to top, var(--bg-color), transparent);">
                  <div class="tag-line" style="margin-bottom: 8px;">Academic Background</div>
                  <div style="font-size: 1.5rem; font-weight: 800; font-family: 'Syne', sans-serif;">{{ personal.education.degree }}</div>
                </div>
             </div>
          </div>

          <div class="order-1 lg:order-2">
            <span class="tag-line">THE STORY</span>
            <h2 style="font-size: 3.5rem; margin-bottom: 32px;">Merging Data with <span class="text-gradient">Logic</span></h2>
            
            <div style="color: var(--text-secondary); font-size: 1.125rem; margin-bottom: 40px;">
               <p *ngFor="let p of personal.bio" style="margin-bottom: 24px;" [innerHTML]="p"></p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
               <div class="card-pro" style="padding: 24px; border-left: 4px solid var(--accent-color);">
                  <div style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase;">Location</div>
                  <div style="font-weight: 700; margin-top: 8px;">{{ personal.location }}</div>
               </div>
               <div class="card-pro" style="padding: 24px; border-left: 4px solid var(--secondary-color);">
                  <div style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase;">University</div>
                  <div style="font-weight: 700; margin-top: 8px;">Stanford (Specialist)</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {
  personal = personal;
}
