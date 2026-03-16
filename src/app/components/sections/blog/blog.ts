import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="blog" class="section-container">
      <div class="section-tag">06 · Insights</div>
      <h2 class="section-title">
        Thought <br/>
        <span class="text-grad">Leadership</span>
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div *ngFor="let post of posts" class="group glass-card overflow-hidden">
          <div class="h-48 bg-[var(--surface-2)] flex items-center justify-center p-8">
             <div class="w-full h-full bg-gradient-to-tr from-purple-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center border border-white/5">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-[var(--accent)]"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
             </div>
          </div>
          <div class="p-8">
            <div class="font-mono text-[0.6rem] uppercase tracking-widest text-[var(--text-dim)] mb-3">{{ post.date }}</div>
            <h3 class="text-xl font-bold font-syne mb-4 group-hover:text-[var(--accent)] transition-colors">{{ post.title }}</h3>
            <p class="text-sm text-[var(--text-muted)] mb-6 line-clamp-2">{{ post.excerpt }}</p>
            <a href="#" class="inline-flex items-center gap-2 text-[var(--accent)] font-bold text-sm">
              Read More
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class BlogComponent {
  posts = [
    {
      title: "The Rise of Agentic AI",
      date: "March 15, 2026",
      excerpt: "Exploring the shift from reactive to proactive AI systems in software engineering."
    },
    {
      title: "Angular 19: New Frontiers",
      date: "Feb 10, 2026",
      excerpt: "A deep dive into the latest performance optimizations and developer experience improvements."
    },
    {
      title: "3D on the Web: Why it Matters",
      date: "Jan 22, 2026",
      excerpt: "How immersive experiences are changing the way we interact with brands online."
    }
  ];
}
