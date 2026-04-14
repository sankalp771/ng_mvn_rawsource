import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class LoginComponent {
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required)
  });
  errorMsg = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  get f() { return this.loginForm.controls; }

  onSubmit() {
    if (this.loginForm.invalid) return;
    this.loading = true;
    this.errorMsg = '';
    const { email, password } = this.loginForm.value;
    this.auth.login(email!, password!).subscribe({
      next: res => {
        this.loading = false;
        if (res.errorCode === '200') {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMsg = res.errorDesc || 'Login failed';
        }
      },
      error: () => {
        this.loading = false;
        this.errorMsg = 'Invalid email or password';
      }
    });
  }
}
