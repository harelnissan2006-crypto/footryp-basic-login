import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-users-list',
  imports: [CommonModule],
  templateUrl: './users-list.html',
  styleUrls: ['./users-list.css'],
  standalone: true
})
export class UsersList {
  users: User[] = [];
  private subscription: any;

  constructor(private userService: UserService, private router: Router) {
    this.users = this.userService.getAllUsers();
  }
  ngOnInit(): void{
    this.users = this.userService.getAllUsers();
    this.subscription = this.userService.dataChanged.subscribe(() => {
      this.users = this.userService.getAllUsers();
    });
  }
  ngOnDestroy(): void {
    if(this.subscription){
      this.subscription.unsubscribe();
    }
  }
  editUser(userId: number): void{
    this.router.navigate(['/edit', userId]);
  }
  deleteUser(userId: number): void {
    this.userService.removeUser(userId);
  }
  goBack(): void {
    this.router.navigate(['/']);
  }
  goToAddUser(): void {
    this.router.navigate(['/register']);
  }
  
}
