import { EventEmitter, Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private STORAGE_KEY = 'network-users';
  public dataChanged = new EventEmitter<void>();
  constructor() {
    this.ensureInitializedData();
  }
  private ensureInitializedData(): void {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const initialData: User[] = [
        {id: 1, name: 'Admin', password: 'admin12', email: 'admin@test.com', favoriteTeam: ''},
        {id: 2, name: 'User', password: 'user12', email: 'user@test.com', favoriteTeam: ''}
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(initialData));
    }
  }
  private loadUsersFromStorage(): User[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) as User[] : [];
  } 

  private saveUsersToStorage(users: User[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
    this.dataChanged.emit();
  }

  getAllUsers(): User[] {
    return this.loadUsersFromStorage();
  }

  addUser(user: User): void {
    const users = this.loadUsersFromStorage();
    users.push(user);
    this.saveUsersToStorage(users);
  }

  removeUser(userId: number): void {
    let users = this.loadUsersFromStorage();
    users = users.filter(user => user.id !== userId);
    this.saveUsersToStorage(users);
  }

  updateUser(updatedUser: User): void {
    const users = this.loadUsersFromStorage();
    const index = users.findIndex(user => user.id === updatedUser.id);
    if (index !== -1) {
      users[index] = updatedUser;
      this.saveUsersToStorage(users);
    }
  }
}