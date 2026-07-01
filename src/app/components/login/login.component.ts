import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

import { MainService } from '../../services/main.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private readonly mainService = inject(MainService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  user = {
    username: '',
    password: ''
  };

  submitted = false;
  errorMsg = '';

  async submit(): Promise<void> {
    if (this.submitted) return;

    this.submitted = true;
    this.errorMsg = '';

    try {
      // const { accessToken, id } = await this.mainService.login(this.user);
      const { accessToken, id } = await this.mainService.login();
      localStorage.setItem('Access Token:', accessToken);
      localStorage.setItem('userId', id);

      this.authService.login(accessToken);
      // console.log(id, "id")
      await this.router.navigate(['/shoping']);

    } catch (error: any) {
      this.errorMsg = error?.error?.message ?? 'Login failed';
      console.error('Login Error:', error);
    } finally {
      this.submitted = false;
    }
  }
}