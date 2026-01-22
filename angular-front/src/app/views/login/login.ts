import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth, LoginResponse, UserData } from '../../services/auth/auth';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { concatMap } from 'rxjs';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true
})
export class Login {
  private http = inject(HttpClient)
  private formBuilder = inject(NonNullableFormBuilder)
  private auth = inject(Auth)
  private router = inject(Router)

  loginForm = this.formBuilder.group({
    username: ['', [Validators.required]],
    password: ['', Validators.required],
  })

  onSubmit() {
    if (this.loginForm.valid) {
      this.http.post<LoginResponse>('/api/token/', this.loginForm.getRawValue()).pipe(
        concatMap(res => {
          this.auth.setTokens(res)

          return this.http.get<UserData>('/api/user')
        })
      )
        .subscribe(
          {
            next: res => {
              this.auth.user.set(res)
              this.router.navigateByUrl('/').then()
            },
            error: err => {
              console.log(err)
            }
          }
        )
    }
  }
}
