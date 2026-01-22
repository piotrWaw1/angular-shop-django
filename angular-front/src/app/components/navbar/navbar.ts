import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth/auth';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  standalone: true
})
export class Navbar {
  auth = inject(Auth);
  private router = inject(Router)

  logout() {
    this.auth.removeTokens();
    this.auth.user.set(null);
    this.router.navigateByUrl('/login').then();
  }

}
