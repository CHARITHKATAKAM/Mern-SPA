import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { personal } from '../../../data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="hero" class="section-padding" style="min-height: 100vh; display: flex; align-items: center; position: relative; overflow: hidden;">
      <!-- Decorative Background Blooms -->
      <div class="bg-glow" style="top: -10%; right: -10%;"></div>
      <div class="bg-glow" style="bottom: -10%; left: -10%; background: radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%);"></div>

      <div class="container-pro">
        <div class="grid-2 items-center">
          <div class="animate-up" style="max-width: 650px;">
            <span class="tag-line">WELCOME TO MY PORTFOLIO</span>
            
            <h1 style="font-size: clamp(3rem, 7vw, 5.5rem); margin-bottom: 24px;">
              Crafting <br/>
              <span class="text-gradient">Intelligent</span> <br/>
              Experiences
            </h1>

            <div style="font-family: monospace; font-size: 1.25rem; color: var(--text-secondary); margin-bottom: 32px; height: 1.5em; display: flex; align-items: center;">
              <span style="color: var(--accent-color); margin-right: 12px;">$</span>
              <span>{{ displayedRole }}</span>
              <span class="cursor">|</span>
            </div>

            <p style="font-size: 1.125rem; color: var(--text-secondary); margin-bottom: 48px; line-height: 1.8;">
              I am <span style="color: white; font-weight: 700;">{{ personal.name }}</span>. 
              I specialize in bridging the gap between advanced <span style="color: white;">AI systems</span> and 
              highly-polished <span style="color: white;">user interfaces</span>.
            </p>

            <div class="flex" style="gap: 20px;">
              <a href="#projects" class="btn-pro btn-solid">VIEW PROJECTS</a>
              <a href="#contact" class="btn-pro btn-outline-pro">LET'S TALK</a>
            </div>
          </div>

          <div class="hidden lg:flex justify-center relative">
            <!-- Professional Abstract Visual -->
            <div style="width: 450px; height: 450px; border: 1px solid rgba(255,255,255,0.05); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
               <div style="width: 350px; height: 350px; border: 2px solid var(--border-color); border-radius: 50%; border-style: dashed;" class="spin-anim"></div>
               
               <div style="position: absolute; width: 200px; height: 200px; background: var(--grad-linear); border-radius: 30px; rotate: 45deg; box-shadow: 0 0 60px rgba(124, 58, 237, 0.4);" class="pulse-anim"></div>
               
               <!-- Orbiting Nodes -->
               <div class="orbit-anim" style="position: absolute; width: 100%; height: 100%;">
                  <div style="position: absolute; top: 0; left: 50%; width: 12px; height: 12px; background: var(--secondary-color); border-radius: 50%; box-shadow: 0 0 20px var(--secondary-color);"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .cursor {
      color: var(--accent-color);
      animation: blink 0.8s infinite;
      font-weight: 400;
    }
    @keyframes blink { 50% { opacity: 0; } }
    
    .spin-anim { animation: spin 20s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    
    .pulse-anim { animation: pulse 3s ease-in-out infinite; }
    @keyframes pulse { 0%, 100% { transform: scale(1) rotate(45deg); opacity: 0.8; } 50% { transform: scale(1.1) rotate(45deg); opacity: 1; } }
    
    .orbit-anim { animation: spin 15s linear infinite; }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  personal = personal;
  roles = ["Full-Stack Engineer", "AI Specialist", "Creative Developer", "Solution Architect"];
  displayedRole = '';
  private roleIdx = 0;
  private isDeleting = false;
  private typingTimer: any;

  ngOnInit() { this.type(); }
  ngOnDestroy() { if (this.typingTimer) clearTimeout(this.typingTimer); }

  private type() {
    const currentRole = this.roles[this.roleIdx];
    
    if (this.isDeleting) {
      this.displayedRole = currentRole.substring(0, this.displayedRole.length - 1);
    } else {
      this.displayedRole = currentRole.substring(0, this.displayedRole.length + 1);
    }

    let typeSpeed = this.isDeleting ? 50 : 100;

    if (!this.isDeleting && this.displayedRole === currentRole) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.displayedRole === '') {
      this.isDeleting = false;
      this.roleIdx = (this.roleIdx + 1) % this.roles.length;
      typeSpeed = 500;
    }

    this.typingTimer = setTimeout(() => this.type(), typeSpeed);
  }
}
