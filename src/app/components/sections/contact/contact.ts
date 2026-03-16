import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { personal } from '../../../data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="contact" class="section-padding">
      <div class="container-pro">
        <div class="card-pro" style="text-align: center; padding: 80px 40px; background: linear-gradient(to bottom right, var(--surface-color), var(--bg-color));">
          <span class="tag-line">CONTACT</span>
          <h2 style="font-size: clamp(2.5rem, 5vw, 4rem); margin-bottom: 24px;">Start a <span class="text-gradient">Conversation</span></h2>
          <p style="color: var(--text-secondary); font-size: 1.25rem; max-width: 600px; margin: 0 auto 48px;">
            Whether you have a project in mind or just want to say hi, my inbox is always open.
          </p>

          <div style="display: flex; flex-direction: column; align-items: center; gap: 32px;">
            <a [href]="'mailto:' + personal.email" class="btn-pro btn-solid" style="font-size: 1.25rem; padding: 20px 48px;">
              {{ personal.email }}
            </a>
            
            <div style="display: flex; gap: 40px;">
              <a [href]="personal.github" target="_blank" class="nav-link">GitHub</a>
              <a [href]="personal.linkedin" target="_blank" class="nav-link">LinkedIn</a>
              <a href="#" class="nav-link">Resume</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ContactComponent {
  personal = personal;
}
