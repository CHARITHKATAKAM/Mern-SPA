import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { skillCategories } from '../../../data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="section-padding" style="background: rgba(15, 23, 42, 0.3)">
      <div class="container-pro text-center">
        <span class="tag-line">MY CAPABILITIES</span>
        <h2 style="font-size: 3.5rem; margin-bottom: 60px;">Technical <span class="text-gradient">Infrastructure</span></h2>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 32px;">
          <div *ngFor="let cat of skillCategories" class="card-pro" style="text-align: left;">
            <div style="font-size: 48px; margin-bottom: 24px;">{{ cat.icon }}</div>
            <h3 style="font-size: 1.5rem; margin-bottom: 24px;">{{ cat.title }}</h3>
            
            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
              <span *ngFor="let s of cat.skills" 
                    style="padding: 8px 16px; background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); border-radius: 8px; font-size: 0.75rem; color: var(--text-secondary); font-family: monospace;">
                {{ s.name }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class SkillsComponent {
  skillCategories = skillCategories;
}
