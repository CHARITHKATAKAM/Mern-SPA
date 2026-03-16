import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-three-d-model',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative w-full h-full flex items-center justify-center">
      <!-- Outer Rotating Rings -->
      <div class="absolute w-[80%] h-[80%] border-2 border-purple-500/20 rounded-[40%_60%_70%_30%] animate-spin-slow"></div>
      <div class="absolute w-[70%] h-[70%] border border-cyan-400/20 rounded-[60%_40%_30%_70%] animate-spin-slow-reverse"></div>
      
      <!-- Central Core Object -->
      <div class="relative z-10 w-48 h-48 group">
         <div class="absolute inset-0 bg-gradient-to-tr from-purple-500 to-cyan-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 animate-pulse"></div>
         <div class="relative w-full h-full glass-card flex items-center justify-center overflow-hidden border-2 border-white/10 shadow-2xl">
            <svg viewBox="0 0 100 100" class="w-24 h-24 text-white transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-[360deg]">
               <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" fill="none" stroke="currentColor" stroke-width="2"/>
               <path d="M50 10 V90 M10 30 L90 70 M90 30 L10 70" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3"/>
               <circle cx="50" cy="50" r="10" fill="#7c3aed" class="animate-pulse"/>
            </svg>
         </div>
      </div>

      <!-- Orbiting Nodes -->
      <div class="absolute w-full h-full animate-spin-orbit">
         <div class="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 blur-sm"></div>
         <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-purple-500 blur-sm"></div>
      </div>
    </div>
  `
})
export class ThreeDModelComponent {}
