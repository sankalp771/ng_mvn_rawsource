import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class RegisterComponent {
  registerForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl(''),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', Validators.required)
  });
  errorMsg = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  get f() { return this.registerForm.controls; }

  onSubmit() {
    if (this.registerForm.invalid) return;
    const { name, email, phone, password, confirmPassword } = this.registerForm.value;
    if (password !== confirmPassword) { this.errorMsg = 'Passwords do not match'; return; }
    this.loading = true;
    this.errorMsg = '';
    this.auth.register(name!, email!, phone || '', password!, confirmPassword!).subscribe({
      next: res => {
        this.loading = false;
        if (res.errorCode === '200') {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMsg = res.errorDesc || 'Registration failed';
        }
      },
      error: () => {
        this.loading = false;
        this.errorMsg = 'Registration failed. Try again.';
      }
    });
  }
}
