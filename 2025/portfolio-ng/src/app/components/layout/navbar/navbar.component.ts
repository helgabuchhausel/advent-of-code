import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Menu, X, Github, Code, Terminal, BrainCircuit } from 'lucide-angular';
import { trigger, style, animate, transition } from '@angular/animations';
import { cn } from '../../../lib/utils';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
    template: `
    <nav class="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div class="container mx-auto px-4 h-16 flex items-center justify-between">
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-2 group">
          <div class="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <lucide-icon name="brain-circuit" class="w-6 h-6 text-primary"></lucide-icon>
          </div>
          <span class="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            Portfolio
          </span>
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-8">
          <a routerLink="/" 
             routerLinkActive="text-primary" 
             [routerLinkActiveOptions]="{exact: true}"
            class="text-sm font-medium text-textMuted hover:text-primary transition-colors flex items-center gap-2">
            <lucide-icon name="code" class="w-4 h-4"></lucide-icon>
            Solutions
          </a>
          <a routerLink="/about" 
             routerLinkActive="text-primary"
             class="text-sm font-medium text-textMuted hover:text-primary transition-colors flex items-center gap-2">
            <lucide-icon name="terminal" class="w-4 h-4"></lucide-icon>
            About
          </a>
          
          <div class="h-4 w-px bg-white/10"></div>

          <a href="https://github.com/retra" target="_blank" rel="noopener noreferrer"
             class="text-textMuted hover:text-white transition-colors">
            <lucide-icon name="github" class="w-5 h-5"></lucide-icon>
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button (click)="toggleMenu()" class="md:hidden p-2 rounded-lg hover:bg-white/5 text-textMuted hover:text-white transition-colors">
          <lucide-icon *ngIf="!isOpen" name="menu" class="w-6 h-6"></lucide-icon>
          <lucide-icon *ngIf="isOpen" name="x" class="w-6 h-6"></lucide-icon>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div *ngIf="isOpen" @slideDown class="md:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl">
        <div class="container mx-auto px-4 py-4 flex flex-col gap-4">
          <a routerLink="/" (click)="closeMenu()" class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-textMuted hover:text-primary transition-colors">
            <lucide-icon name="code" class="w-5 h-5"></lucide-icon>
            Solutions
          </a>
          <a routerLink="/about" (click)="closeMenu()" class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-textMuted hover:text-primary transition-colors">
            <lucide-icon name="terminal" class="w-5 h-5"></lucide-icon>
            About
          </a>
          <a href="https://github.com/retra" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-textMuted hover:text-white transition-colors">
            <lucide-icon name="github" class="w-5 h-5"></lucide-icon>
            GitHub
          </a>
        </div>
      </div>
    </nav>
  `,
    animations: [
        trigger('slideDown', [
            transition(':enter', [
                style({ height: 0, opacity: 0 }),
                animate('200ms ease-out', style({ height: '*', opacity: 1 }))
            ]),
            transition(':leave', [
                animate('200ms ease-in', style({ height: 0, opacity: 0 }))
            ])
        ])
    ]
})
export class NavbarComponent {
    isOpen = false;

    toggleMenu() {
        this.isOpen = !this.isOpen;
    }

    closeMenu() {
        this.isOpen = false;
    }
}
