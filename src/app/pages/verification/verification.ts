import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-verification',
  imports: [CommonModule, FormsModule],
  templateUrl: './verification.html',
  styleUrl: './verification.css',
})
export class Verification implements AfterViewInit {
  constructor(private router: Router, private authService: AuthService) {
    this.authService.awaitingVerification = false;
  }

  @ViewChild('code') code!: ElementRef<HTMLInputElement>;
  isButtonDisabled = true;
  errorMessage: string = '';
  ngAfterViewInit() {
    this.isButtonDisabled = this.code.nativeElement.value.length !== 6;
  }
  handleVerifyCode() {
    const codeValue = this.code.nativeElement.value;
    this.errorMessage = '';

    if (codeValue.length !== 6) {
      return (this.errorMessage = 'Please enter a 6-digit verification code.');
    }
    if (this.authService.isRegisterVerification) {
      const { email, name, location, gender, age, phone, password } =
        history.state.credentials;
      this.authService
        .confirmSignUp(
          codeValue,
          email,
          password,
          name,
          phone,
          location,
          gender,
          age
        )
        .subscribe({
          next: (signInResponse) => {
            if (signInResponse.status == 201) {
              const body = signInResponse.body as { accessToken: string };
              this.authService.setAccessToken(body.accessToken);
              this.authService.saveUser().subscribe({
                next: (saveUserResponse) => {
                  if (saveUserResponse.body) {
                    this.authService.setAccessToken(
                      signInResponse.body!.accessToken
                    );
                    this.router.navigate(['/']);
                  }
                },
              });
            }
          },
          error: (error) => {
            this.errorMessage = 'Invalid verification code. Please try again.';
            this.code.nativeElement.value = '';
            this.isButtonDisabled = true;
          },
        });
      return;
    }
    const { email, password } = history.state;
    this.authService.confirmSignIn(codeValue, email, password).subscribe({
      next: (signInResponse) => {
        if (signInResponse.status == 200) {
          const body = signInResponse.body as { accessToken: string };
          this.authService.setAccessToken(body.accessToken);
          this.authService.saveUser().subscribe({
            next: (saveUserResponse) => {
              if (saveUserResponse.body) {
                this.authService.setAccessToken(
                  signInResponse.body!.accessToken
                );

                this.router.navigate(['/']);
              }
            },
          });
        }
      },
      error: (error) => {
        this.errorMessage = 'Invalid verification code. Please try again.';
        this.code.nativeElement.value = '';
        this.isButtonDisabled = true;
      },
    });
    return;
  }
  handleInput() {
    this.isButtonDisabled = this.code.nativeElement.value.length !== 6;
  }

  handleResendCode() {
    console.log('Resend code requested');
  }
}
