import {EventEmitter, Injectable } from '@angular/core';
import { Match } from '../models/match.model';

@Injectable({
  providedIn: 'root',
})
export class MatchService {
  private STORAGE_KEY = 'network-matches';
  public dataChanged = new EventEmitter<void>();

  constructor() {
    this.ensureInitializedData();
  }

  private ensureInitializedData(): void {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const initialData: Match[] = [
        {
          id: 1,
          homeTeam: 'Paris Saint-Germain',
          awayTeam: 'Olympique de Marseille',
          date: '2026-01-15',
          time: '21:00',
          stadium: 'Parc des Princes',
        }
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(initialData));
    }
  }
  private loadMatchesFromStorage(): Match[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) as Match[] : [];
  }
  private saveMatchesToStorage(matches: Match[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(matches));
    this.dataChanged.emit();
  }
  getAllMatches(): Match[] {
    return this.loadMatchesFromStorage();
  }
  addMatch(match: Match): void {
    const matches = this.loadMatchesFromStorage();
    matches.push(match);
    this.saveMatchesToStorage(matches);
  }
  removeMatch(matchId: number): void {
    let matches = this.loadMatchesFromStorage();
    matches = matches.filter(match => match.id !== matchId);
    this.saveMatchesToStorage(matches);
  }
  updateMatch(updatedMatch: Match): void {
    const matches = this.loadMatchesFromStorage();
    const index = matches.findIndex(match => match.id === updatedMatch.id);
    if (index !== -1) {
      matches[index] = updatedMatch;
      this.saveMatchesToStorage(matches);
    }
  }
}
