import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { User } from '../../types/user.type';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { Camera, LucideAngularModule } from 'lucide-angular';
import { ProfileService } from '../../services/profile.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [
    Footer,
    Header,
    CommonModule,
    LucideAngularModule,
    ReactiveFormsModule,
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  readonly cameraIcon = Camera;
  user: User | null = null;
  userForm!: FormGroup;
  selectedFile!: File;

  constructor(
    private authService: AuthService,
    private profileService: ProfileService,
    private fb: FormBuilder
  ) {}

  onSubmit() {
    this.profileService
      .updateUserProfile(
        this.userForm.value.name,
        this.userForm.value.phone,
        this.userForm.value.location,
        this.userForm.value.age,
        this.selectedFile,
        this.userForm.value.gender
      )
      .subscribe({
        next: (response) => console.log(response),
      });
    if (this.selectedFile) {
      this.profileService.updateAvatar(this.selectedFile).subscribe({
        next: (response) => console.log(response),
      });
    }
  }

  ngOnInit() {
    this.user = this.authService.user;
    if (this.user) {
      this.userForm = this.fb.group({
        name: [this.user.name],
        email: [this.user.email],
        phone: [this.user.phone],
        location: [this.user.location],
        age: [this.user.age],
        gender: [this.user.gender],
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.userForm.patchValue({ avatar: reader.result as string });
        this.user = { ...this.user, avatar: reader.result as string } as any;
      };
      reader.readAsDataURL(file);
    }
  }
}
