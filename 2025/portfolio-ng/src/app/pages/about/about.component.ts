import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Mail, Github, Linkedin, Code2, Brain, Database, LineChart } from 'lucide-angular';
import { trigger, style, animate, transition, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  providers: [
    { provide: LucideAngularModule, useValue: LucideAngularModule.pick({ Mail, Github, Linkedin, Code2, Brain, Database, LineChart }) }
  ],
  template: `
    <div class="max-w-4xl mx-auto space-y-16">
      <!-- Header / Bio -->
      <section class="text-center space-y-6" @fadeInUp>
        <div class="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary p-1">
          <div class="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
            <span class="text-4xl">👨‍💻</span>
          </div>
        </div>

        <h1 class="text-4xl font-bold">
          Hello, I'm <span class="text-primary">Retra</span>
        </h1>

        <p class="text-xl text-textMuted max-w-2xl mx-auto leading-relaxed">
          A passionate Data Scientist and Engineer turning raw data into actionable insights.
          Specializing in building robust data pipelines, predictive models, and scalable algorithms.
        </p>

        <div class="flex items-center justify-center gap-4">
          <a href="mailto:hello@example.com" class="p-2 rounded-full bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5 text-textMuted hover:text-primary">
            <lucide-icon name="mail" class="w-5 h-5"></lucide-icon>
          </a>
          <a href="https://github.com" class="p-2 rounded-full bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5 text-textMuted hover:text-primary">
            <lucide-icon name="github" class="w-5 h-5"></lucide-icon>
          </a>
          <a href="https://linkedin.com" class="p-2 rounded-full bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5 text-textMuted hover:text-primary">
            <lucide-icon name="linkedin" class="w-5 h-5"></lucide-icon>
          </a>
        </div>
      </section>

      <!-- Skills & Timeline -->
      <section class="grid md:grid-cols-2 gap-12">
        <!-- Skills -->
        <div class="space-y-6" @staggerChildren>
          <h2 class="text-2xl font-bold border-l-4 border-primary pl-4">Technical Expertise</h2>
          <div class="space-y-4">
            @for (skill of skills; track skill.name) {
              <div class="space-y-2">
                <div class="flex justify-between text-sm font-medium">
                  <span class="flex items-center gap-2">
                    <lucide-icon [name]="skill.iconName" class="w-4 h-4"></lucide-icon>
                    {{ skill.name }}
                  </span>
                  <span class="text-primary">{{ skill.level }}%</span>
                </div>
                <div class="h-2 bg-surface rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                       [style.width.%]="skill.level"
                       style="transition: width 1s ease-out;"></div>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Journey -->
        <div class="space-y-6" @slideInRight>
          <h2 class="text-2xl font-bold border-l-4 border-secondary pl-4">My Journey</h2>
          <div class="space-y-8 border-l border-white/10 pl-8 ml-2 relative">
            @for (exp of experience; track exp.year) {
              <div class="relative">
                <div class="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-background border-4 border-secondary shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                <div class="text-sm text-secondary font-mono mb-1">{{ exp.year }}</div>
                <h3 class="text-lg font-bold">{{ exp.role }}</h3>
                <p class="text-textMuted text-sm">{{ exp.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>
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
        query('div.space-y-2', [
          style({ opacity: 0, transform: 'translateX(-20px)' }),
          stagger(100, [
            animate('0.4s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class AboutComponent {
  skills = [
    { name: "Python & Pandas", level: 95, iconName: 'code-2' },
    { name: "Machine Learning", level: 85, iconName: 'brain' },
    { name: "SQL & Databases", level: 90, iconName: 'database' },
    { name: "Data Visualization", level: 80, iconName: 'line-chart' },
  ];

  experience = [
    { year: "2025", role: "Data Scientist", desc: "Building advanced portfolios and solving AoC 2025." },
    { year: "2023", role: "Data Analyst", desc: "Analyzed large datasets to drive business growth." },
    { year: "2021", role: "CS Student", desc: "Focusing on AI/ML and Algorithms." },
  ];
}
