import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <footer class="border-t border-white/10 bg-background py-8 mt-auto">
      <div class="container mx-auto px-4 text-center">
        <p class="text-textMuted text-sm">
          Built with <span class="text-primary font-bold">Angular</span> & <span class="text-accent font-bold">Tailwind CSS</span>
        </p>
        <p class="text-white/20 text-xs mt-2">
          © {{ year }} Data Science Portfolio
        </p>
      </div>
    </footer>
  `
})
export class FooterComponent {
    year = new Date().getFullYear();
}
