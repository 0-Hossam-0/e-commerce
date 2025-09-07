import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Eye, EyeOff, LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [RouterLink, CommonModule, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp implements OnInit {
  readonly eyeIcon = Eye;
  readonly eyeOffIcon = EyeOff;
  signUpForm!: FormGroup;
  isLoading: boolean = false;
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;

  private passwordMatchValidator(group: FormGroup): ValidationErrors | null {
    const password = group.get('password');
    const confirmPassword = group.get('confirmPassword');

    if (
      password &&
      confirmPassword &&
      password.value !== confirmPassword.value
    ) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }

    return null;
  }

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signUpForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]],
        phone: [
          '',
          [
            Validators.required,
            Validators.pattern(/^(\+20|0)?1[0125][0-9]{8}$/),
          ],
        ],
        location: ['', [Validators.required]],
        gender: ['', [Validators.required]],
        age: [null, [Validators.required, Validators.min(16)]],
        terms: [false, [Validators.requiredTrue]],
      },
      {
        validators: this.passwordMatchValidator,
      }
    );
  }

  getErrorMessage(controlName: string): string {
    const control = this.signUpForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) {
        return 'This field is required';
      }
      if (control.errors?.['email']) {
        return 'Please enter a valid email address';
      }
      if (control.errors?.['minlength']) {
        const minLength = control.errors?.['minlength'].requiredLength;
        return `Minimum length is ${minLength} characters`;
      }
      if (control.errors?.['min']) {
        return 'Age must be at least 13 years';
      }
      if (control.errors?.['pattern'] && controlName === 'phone') {
        return 'Please enter a valid Egyptian phone number';
      }
      if (control.errors?.['passwordMismatch']) {
        return 'Passwords do not match';
      }
      if (control.errors?.['duplicate'] && controlName === 'email') {
        return 'This email is already registered';
      }
    }
    return '';
  }

  isFieldInvalid(controlName: string): boolean {
    const control = this.signUpForm.get(controlName);
    return control?.invalid && (control?.dirty || control?.touched)
      ? true
      : false;
  }

  ngOnInit(): void {}

  togglePassword() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  toggleConfirmPassword() {
    this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
  }

  errorMessage: string = '';

  signUp() {
    if (this.signUpForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      this.authService.signUp(this.signUpForm.value).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.authService.awaitingVerification = true;
          this.authService.isRegisterVerification = true;
          this.router.navigate(['/verification'], {
            state: {credentials: this.signUpForm.value}
          });
        },
        error: (error) => {
          this.isLoading = false;
          if (error.status === 409) {
            this.errorMessage = 'This email is already registered';
            this.signUpForm.get('email')?.setErrors({ duplicate: true });
          } else if (error.status === 400) {
            this.errorMessage = error.error?.message || 'Invalid form data';
          } else {
            this.errorMessage = 'An error occurred. Please try again later.';
          }
          console.error('Sign up error:', error);
        },
        complete: () => {
          console.log('Sign up request completed');
        },
      });
    } else {
      Object.keys(this.signUpForm.controls).forEach((key) => {
        const control = this.signUpForm.get(key);
        control?.markAsTouched();
      });
    }
  }
}
