import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { Challenge } from '../models/challenge.model';

@Injectable({
    providedIn: 'root'
})
export class ChallengeService {
    private http = inject(HttpClient);
    private dataUrl = 'assets/data/challenges.json';

    private challenges$ = this.http.get<Challenge[]>(this.dataUrl).pipe(
        shareReplay(1)
    );

    getChallenges(): Observable<Challenge[]> {
        return this.challenges$;
    }

    getChallengeById(id: number): Observable<Challenge | undefined> {
        return this.challenges$.pipe(
            map(challenges => challenges.find(c => c.id === id))
        );
    }
}
