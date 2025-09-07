import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideAngularModule, ShoppingCart } from 'lucide-angular';
import { AuthService } from '../../services/auth.service';
import { User } from '../../types/user.type';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule, LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  readonly cartIcon = ShoppingCart;
  user: User | null = null;
  isAdmin: boolean = false;
  isLoggedIn: boolean = false;

  constructor(private router: Router, private authService: AuthService) {}

  getCurrentRoute() {
    return this.router.url;
  }
  ngOnInit(): void {
    this.isAdmin = this.authService.user?.role === 'admin';
    this.isLoggedIn = !!this.authService.user;
    this.user = this.authService.user;
  }

  ngOnDestroy(): void {}

  logout() {
    this.authService.logout().subscribe({
      next: (response) => {
        this.isLoggedIn = false;
        this.router.navigate(['/signin']);
      },
    });
  }

  search() {
    console.log(this.authService.user);
    console.log(this.authService.getAccessToken());
  }
}
