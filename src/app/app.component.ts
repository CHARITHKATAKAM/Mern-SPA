import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/ui/navbar/navbar';
import { HeroComponent } from './components/sections/hero/hero';
import { AboutComponent } from './components/sections/about/about';
import { SkillsComponent } from './components/sections/skills/skills';
import { ProjectsComponent } from './components/sections/projects/projects';
import { InternshipComponent } from './components/sections/internship/internship';
import { BlogComponent } from './components/sections/blog/blog';
import { ContactComponent } from './components/sections/contact/contact';
import { FooterComponent } from './components/ui/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    InternshipComponent,
    BlogComponent,
    ContactComponent,
    FooterComponent
  ],
  template: `
    <app-navbar></app-navbar>
    
    <main>
      <app-hero></app-hero>
      <app-about></app-about>
      <app-skills></app-skills>
      <app-projects></app-projects>
      <app-internship></app-internship>
      <app-blog></app-blog>
      <app-contact></app-contact>
    </main>

    <app-footer></app-footer>

    <!-- Global Background Elements -->
    <div class="blob" style="top: -100px; right: -100px;"></div>
    <div class="blob" style="bottom: 10%; left: -100px; background: #06b6d4;"></div>
  `
})
export class App {
  title = 'portfolio-spa';
}
