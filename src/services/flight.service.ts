import {EventEmitter, Injectable } from '@angular/core';
import { Flight } from '../models/flight.model';

@Injectable({
  providedIn: 'root',
})
export class FlightService {
  private STORAGE_KEY = 'network-flights';
  public dataChanged = new EventEmitter<void>();
  constructor() {
    this.ensureInitializedData();
  }
  private ensureInitializedData(): void {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const initialData: Flight[] = [
        {id: 1,
        departure: 'Tel Aviv', 
        arrival: 'Paris', 
        date: '2026-01-13', 
        time: '10:00', 
        price: 450, 
        airline: 'Air France', 
        flightNumber: 'AF123'}
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(initialData));
    }
  }
  private loadFlightsFromStorage(): Flight[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) as Flight[] : [];
  }
  private saveFlightsToStorage(flights: Flight[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(flights));
    this.dataChanged.emit();
  }
  getAllFlights(): Flight[] {
    return this.loadFlightsFromStorage();
  }
  addFlight(flight: Flight): void {
    const flights = this.loadFlightsFromStorage();
    flights.push(flight);
    this.saveFlightsToStorage(flights);
  }
  removeFlight(flightId: number): void {
    let flights = this.loadFlightsFromStorage();
    flights = flights.filter(flight => flight.id !== flightId);
    this.saveFlightsToStorage(flights);
  }
  updateFlight(updatedFlight: Flight): void {
    const flights = this.loadFlightsFromStorage();
    const index = flights.findIndex(flight => flight.id === updatedFlight.id);
    if (index !== -1) {
      flights[index] = updatedFlight;
      this.saveFlightsToStorage(flights);
    }
  }
}