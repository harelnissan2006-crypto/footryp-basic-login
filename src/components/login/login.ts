import { Component} from '@angular/core';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  name: string = '';
  password: string = '';
  error: string = '';

  constructor(private userService: UserService, private router: Router) {}
  login(){
    const users = this.userService.getAllUsers();
    const userFound = users.find(user => user.name === this.name && user.password === this.password);
    if(!userFound){
      this.error = 'User Not Found or Invalid username or password';
    }
    else{
      this.error = '';
      this.router.navigate(['/users']);
    }
  }
  goToUsersList(){
    this.router.navigate(['/users']);
  }
  goToRegister(){
    this.router.navigate(['/register']);
  }
}
