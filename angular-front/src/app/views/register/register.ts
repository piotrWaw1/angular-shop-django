import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
  standalone: true
})
export class Register {
  private http = inject(HttpClient)
  private formBuilder = inject(NonNullableFormBuilder)
  private router = inject(Router)

  registerForm = this.formBuilder.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  })

  onSubmit() {
    if (this.registerForm.valid) {
      this.http.post('/api/register/', this.registerForm.getRawValue())
        .subscribe(
          {
            next: res => {
              console.log(res)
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
