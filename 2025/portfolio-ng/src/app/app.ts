import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/layout/navbar/navbar.component';
import { FooterComponent } from './components/layout/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <div class="min-h-screen flex flex-col bg-background font-sans text-text overflow-hidden relative">
      <!-- Ambient Background Effects -->
      <div class="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-blob"></div>
      <div class="fixed bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none animate-blob animation-delay-2000"></div>

      <!-- Main Layout -->
      <app-navbar></app-navbar>
      
      <main class="flex-grow container mx-auto px-4 py-8 relative z-10 w-full max-w-7xl">
        <router-outlet></router-outlet>
      </main>

      <app-footer></app-footer>
    </div>
  `
})
export class AppComponent {
  title = 'portfolio-ng';
}
