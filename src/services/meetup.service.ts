import {EventEmitter, Injectable } from '@angular/core';
import { Meetup } from '../models/meetup.model';

@Injectable({
  providedIn: 'root',
})
export class MeetupService {
  private STORAGE_KEY = 'network-meetups';
  public dataChanged = new EventEmitter<void>();

  constructor() {
    this.ensureInitializedData();
  }
  private ensureInitializedData(): void {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const initialData: Meetup[] = [
        {
          id: 1, matchId: 1, creatorUserId: 1, location:'Tour Eiffel, Paris', participants:[], date:'2026-01-14', time:'18:00'
        }
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(initialData));
    }
  }
  private loadMeetupsFromStorage(): Meetup[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) as Meetup[] : [];
  }
  private saveMeetupsToStorage(meetups: Meetup[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(meetups));
    this.dataChanged.emit();
  }
  getAllMeetups(): Meetup[] {
    return this.loadMeetupsFromStorage();
  }
  addMeetup(meetup: Meetup): void {
    const meetups = this.loadMeetupsFromStorage();
    meetups.push(meetup);
    this.saveMeetupsToStorage(meetups);
  }
  removeMeetup(meetupId: number): void {
    let meetups = this.loadMeetupsFromStorage();
    meetups = meetups.filter(meetup => meetup.id !== meetupId);
    this.saveMeetupsToStorage(meetups);
  }
  updateMeetup(updatedMeetup: Meetup): void {
    const meetups = this.loadMeetupsFromStorage();
    const index = meetups.findIndex(meetup => meetup.id === updatedMeetup.id);
    if (index !== -1) {
      meetups[index] = updatedMeetup;
      this.saveMeetupsToStorage(meetups);
    }
  }
}