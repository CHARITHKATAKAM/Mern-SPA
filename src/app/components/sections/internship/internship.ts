import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-internship',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="internship" class="section-container">
      <div class="section-tag">05 · Experience</div>
      <h2 class="section-title">
        Professional <br/>
        <span class="text-grad">Journey</span>
      </h2>

      <div class="space-y-8">
        <div *ngFor="let exp of experience" class="glass-card p-10 group hover:border-[var(--accent)] transition-all">
          <div class="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h3 class="text-2xl font-bold font-syne mb-2">{{ exp.role }}</h3>
              <div class="text-[var(--accent)] font-mono text-sm mb-4">{{ exp.company }}</div>
              <ul class="space-y-3 text-[var(--text-muted)] list-disc list-inside">
                <li *ngFor="let point of exp.points">{{ point }}</li>
              </ul>
            </div>
            <div class="text-right">
              <span class="px-4 py-2 glass-card font-mono text-[0.6rem] uppercase tracking-widest text-[var(--text-dim)]">
                {{ exp.period }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class InternshipComponent {
  experience = [
    {
      role: "AI Research Engineer Intern",
      company: "Future Labs Inc.",
      period: "June 2025 – Present",
      points: [
         "Optimized deep learning models for real-time edge deployment.",
         "Collaborated on a novel generative UI framework using Angular.",
         "Implemented high-performance data processing pipelines."
      ]
    },
    {
      role: "Full-Stack Developer Intern",
      company: "CloudVortex Systems",
      period: "Jan 2024 – May 2024",
      points: [
         "Built responsive dashboards using Angular and NgRx.",
         "Maintained Node.js microservices for a large-scale SaaS platform.",
         "Improved application load time by 40% through lazy loading."
      ]
    }
  ];
}
