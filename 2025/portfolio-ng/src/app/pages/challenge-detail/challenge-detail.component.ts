import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { MarkdownComponent } from 'ngx-markdown';
import { Highlight } from 'ngx-highlightjs';
import { HighlightLineNumbers } from 'ngx-highlightjs/line-numbers';
import { trigger, style, animate, transition } from '@angular/animations';
import { ChallengeService } from '../../services/challenge.service';
import { Challenge } from '../../models/challenge.model';
import { switchMap, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-challenge-detail',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        LucideAngularModule,
        MarkdownComponent,
        Highlight,
        HighlightLineNumbers
    ],
    template: `
    @if (challenge$ | async; as challenge) {
      <div class="max-w-5xl mx-auto space-y-8" @fadeIn>
        <!-- Header -->
        <div class="flex items-center gap-4">
          <a routerLink="/" class="p-2 rounded-lg bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5">
            <lucide-icon name="arrow-left" class="w-5 h-5"></lucide-icon>
          </a>
          <div>
            <div class="text-sm text-textMuted font-mono mb-1">Challenge {{ challenge.id | number:'2.0' }}</div>
            <h1 class="text-3xl font-bold">{{ challenge.title }}</h1>
          </div>
        </div>

        <!-- Content Area -->
        <div class="bg-surface border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
          <!-- Tabs -->
          <div class="flex border-b border-white/5 bg-black/20">
            <button
              (click)="activeTab.set('problem')"
              class="flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative"
              [class.text-primary]="activeTab() === 'problem'"
              [class.text-textMuted]="activeTab() !== 'problem'"
            >
              <lucide-icon name="file-text" class="w-4 h-4"></lucide-icon>
              Problem Description
              @if (activeTab() === 'problem') {
                <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" @slideTab></div>
              }
            </button>

            <button
              (click)="activeTab.set('solution')"
              class="flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative"
              [class.text-secondary]="activeTab() === 'solution'"
              [class.text-textMuted]="activeTab() !== 'solution'"
            >
              <lucide-icon name="code-2" class="w-4 h-4"></lucide-icon>
              Python Solution
              @if (activeTab() === 'solution') {
                <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary" @slideTab></div>
              }
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 md:p-8 min-h-[500px] bg-background/50">
            @if (activeTab() === 'problem') {
              <div class="prose prose-invert prose-blue max-w-none animate-in fade-in duration-300">
                @if (challenge.files.md) {
                  <markdown [data]="challenge.files.md"></markdown>
                } @else {
                  <div class="flex flex-col items-center justify-center h-64 text-textMuted">
                    <lucide-icon name="file-text" class="w-12 h-12 mb-4 opacity-20"></lucide-icon>
                    <p>No description available.</p>
                  </div>
                }
              </div>
            } @else {
              <div class="relative group animate-in fade-in duration-300">
                @if (challenge.files.py) {
                  <div class="rounded-xl overflow-hidden border border-white/10 shadow-lg bg-[#1e1e1e]">
                    <div class="flex items-center justify-between px-4 py-2 bg-[#1e1e1e] border-b border-white/5">
                      <span class="text-xs text-textMuted font-mono">solution.py</span>
                      <div class="flex gap-1.5">
                        <div class="w-3 h-3 rounded-full bg-red-500/20"></div>
                        <div class="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                        <div class="w-3 h-3 rounded-full bg-green-500/20"></div>
                      </div>
                    </div>
                    <code [highlight]="challenge.files.py" language="python" lineNumbers class="block text-sm p-4"></code>
                  </div>
                } @else {
                  <div class="flex flex-col items-center justify-center h-64 text-textMuted">
                    <lucide-icon name="terminal" class="w-12 h-12 mb-4 opacity-20"></lucide-icon>
                    <p>No solution code found.</p>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    } @else {
      <div class="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <div class="text-2xl text-textMuted">Challenge not found</div>
        <a routerLink="/" class="text-primary hover:underline">Back to Home</a>
      </div>
    }
  `,
    animations: [
        trigger('fadeIn', [
            transition(':enter', [
                style({ opacity: 0, transform: 'translateY(10px)' }),
                animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
            ])
        ]),
        trigger('slideTab', [
            transition(':enter', [
                style({ width: 0, opacity: 0 }),
                animate('300ms ease-out', style({ width: '100%', opacity: 1 }))
            ])
        ])
    ]
})
export class ChallengeDetailComponent {
    private route = inject(ActivatedRoute);
    private challengeService = inject(ChallengeService);

    activeTab = signal<'problem' | 'solution'>('problem');

    challenge$: Observable<Challenge | undefined> = this.route.paramMap.pipe(
        map(params => Number(params.get('id'))),
        switchMap(id => this.challengeService.getChallengeById(id))
    );
}
