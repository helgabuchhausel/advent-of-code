import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Activity, Database, Cpu, Terminal, ArrowRight } from 'lucide-angular';
import { trigger, style, animate, transition, query, stagger } from '@angular/animations';
import { ChallengeService } from '../../services/challenge.service';
import { Challenge } from '../../models/challenge.model';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink, LucideAngularModule],
    template: `
    <div class="space-y-12">
      <!-- Hero Section -->
      <section class="text-center space-y-4 py-12" @fadeInUp>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-4">
          <lucide-icon name="activity" class="w-4 h-4"></lucide-icon>
          <span>Data Engineering & Algorithms</span>
        </div>

        <h1 class="text-4xl md:text-6xl font-bold tracking-tight">
          Solving <span class="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Complex Problems</span><br />
          with Elegant Code
        </h1>

        <p class="text-textMuted max-w-2xl mx-auto text-lg">
          A collection of algorithmic challenges and data processing solutions.
          Exploring efficiency, readability, and modern Python practices.
        </p>
      </section>

      <!-- Stats / Tech Stack -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6" @staggerChildren>
        @for (stat of stats; track stat.label) {
          <div class="p-6 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-sm flex items-center justify-center gap-4" [ngClass]="stat.color">
            <div class="p-3 rounded-xl" [ngClass]="stat.bg">
              <lucide-icon [name]="stat.iconName" class="w-6 h-6"></lucide-icon>
            </div>
            <span class="font-semibold text-lg text-text">{{ stat.label }}</span>
          </div>
        }
      </div>

      <!-- Challenge Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" @staggerChildren>
        @for (challenge of challenges$ | async; track challenge.id) {
          <a [routerLink]="['/challenge', challenge.id]" class="block">
            <div class="group relative bg-surface border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] flex flex-col h-full">
              <div class="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <lucide-icon name="terminal" class="w-24 h-24"></lucide-icon>
              </div>

              <div class="p-6 flex flex-col h-full relative z-10">
                <div class="flex items-center justify-between mb-4">
                  <div class="text-3xl font-mono font-bold text-primary/50 group-hover:text-primary transition-colors">
                    {{ challenge.id | number:'2.0' }}
                  </div>
                  <div class="px-2 py-1 bg-white/5 rounded text-xs font-mono text-textMuted uppercase">
                    Python
                  </div>
                </div>

                <h3 class="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {{ challenge.title }}
                </h3>

                <div class="mt-auto pt-6 flex items-center text-sm text-textMuted group-hover:text-accent transition-colors gap-2">
                  <span>View Solution</span>
                  <lucide-icon name="arrow-right" class="w-4 h-4 transform group-hover:translate-x-1 transition-transform"></lucide-icon>
                </div>
              </div>
            </div>
          </a>
        }
      </div>
    </div>
  `,
    animations: [
        trigger('fadeInUp', [
            transition(':enter', [
                style({ opacity: 0, transform: 'translateY(20px)' }),
                animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
            ])
        ]),
        trigger('staggerChildren', [
            transition(':enter', [
                query('div, a', [
                    style({ opacity: 0, transform: 'translateY(20px)' }),
                    stagger(100, [
                        animate('0.4s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
                    ])
                ], { optional: true })
            ])
        ])
    ]
})
export class HomeComponent {
    private challengeService = inject(ChallengeService);
    challenges$: Observable<Challenge[]> = this.challengeService.getChallenges();

    stats = [
        { iconName: 'database', label: "Data Structures", bg: "bg-blue-500/10", color: "text-blue-400" },
        { iconName: 'cpu', label: "Algorithms", bg: "bg-purple-500/10", color: "text-purple-400" },
        { iconName: 'terminal', label: "Python Solutions", bg: "bg-green-500/10", color: "text-green-400" },
    ];
}
