import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Eye, EyeOff, LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  imports: [RouterLink, LucideAngularModule, CommonModule, ReactiveFormsModule],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn {
  readonly eyeIcon = Eye;
  readonly eyeOffIcon = EyeOff;
  isPasswordVisible: boolean = false;
  signInForm: FormGroup;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.signInForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  handleSignIn() {
    this.errorMessage = '';

    if (this.signInForm.valid) {
      this.isLoading = true;
      const { email, password } = this.signInForm.value;

      this.authService.signIn(email, password).subscribe({
        next: (signInResponse) => {
          this.isLoading = false;
          if (signInResponse.status == 202) {
            this.authService.awaitingVerification = true;
            this.authService.isRegisterVerification = false;
            this.router.navigate(['/verification'], {
              state: { email: email, password: password },
            });
          } else {
            this.authService.saveUser().subscribe({
              next: (userResponse) => {
                if (userResponse.body) {
                  this.authService.setAccessToken(signInResponse.body!.accessToken);
                  this.router.navigate(['/']);
                }
              },
            });
          }
        },
        error: (error) => {
          this.isLoading = false;
          if (error.status === 401) {
            this.errorMessage = 'Invalid email or password';
          } else if (error.status === 0) {
            this.errorMessage =
              'Unable to connect to the server. Please check your internet connection.';
          } else {
            this.errorMessage =
              error.error?.message ||
              'An unexpected error occurred. Please try again later.';
          }
          console.error('Sign in failed:', error);
        },
      });
    } else {
      Object.keys(this.signInForm.controls).forEach((key) => {
        const control = this.signInForm.get(key);
        control?.markAsTouched();
      });
    }
  }
}
