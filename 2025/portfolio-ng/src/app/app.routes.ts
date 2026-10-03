import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ChallengeDetailComponent } from './pages/challenge-detail/challenge-detail.component';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'challenge/:id', component: ChallengeDetailComponent },
    { path: 'about', component: AboutComponent },
];
