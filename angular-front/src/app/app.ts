import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Auth, UserData } from './services/auth/auth';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private auth = inject(Auth);
  private http = inject(HttpClient);

  ngOnInit() {
    this.http.get<UserData>('/api/user/').subscribe({
      next: response => {
        this.auth.user.set(response);
      },
      error: error => {
        this.auth.user.set(null);
      }
    })
  }
}
