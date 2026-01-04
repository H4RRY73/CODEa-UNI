import { Component } from '@angular/core';
import {Auth} from '../../services/auth';
import {Router} from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: Auth, private router: Router) {}

  onLogin() {
    const creds = { username: this.username, password: this.password };

    this.authService.login(creds).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Usuario o contraseña incorrectos';
      }
    });
  }
}
