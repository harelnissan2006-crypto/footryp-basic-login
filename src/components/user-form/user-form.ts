import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { User } from '../../models/user.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  id: number | null = null;

  name: string = '';
  email: string = ''
  password: string = '';
  favoriteTeam: string = '';
  error: string = '';

  constructor(private userService: UserService, private router: Router, private route: ActivatedRoute) {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.id = idParam ? Number(idParam) : null;
    if(this.id !== null) {
      const user = this.userService.getAllUsers().find(u => u.id === this.id);
      if(user) {
        this.name = user.name;
        this.email = user.email;
        this.password = user.password;
        this.favoriteTeam = user.favoriteTeam;
      }
    }
  }
  save(){
    this.error = '';
    const users = this.userService.getAllUsers();
    const nameExists = users.some(u => u.name === this.name && u.id !== this.id);

    const emailExists = users.some(u => u.email === this.email && u.id !== this.id);
    if(nameExists) {
      this.error = 'Username already exists.';
      return;
    }
    if(emailExists) {
      this.error = 'Email already exists.';
      return;
    }

    if(this.id === null) {
      const newUser: User = {
        id: users.length ? users[users.length -1].id + 1 : 1,
        name: this.name,
        email: this.email,
        password: this.password,
        favoriteTeam: this.favoriteTeam
      };
      this.userService.addUser(newUser);
    } else {  
      const updatedUser: User = {
        id: this.id,
        name: this.name,
        email: this.email,
        password: this.password,
        favoriteTeam: this.favoriteTeam
      };
      this.userService.updateUser(updatedUser);
    }
    this.router.navigate(['/users']);
  }
  goBack(){
    this.router.navigate(['/users']);
  }
}