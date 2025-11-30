import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsersList } from "../components/users-list/users-list";
import { Login } from '../components/login/login'; 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Login, UsersList],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
  
})
export class App {
  protected readonly title = signal('BasicFanTripProject');
}
