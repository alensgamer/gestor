import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit{
  private authService = inject(Auth);
  private router = inject(Router);

  email = '';
  password = '';
  errorMsg = signal<string | null>(null);
  loading = signal<Boolean>(false);

  ngOnInit(): void {
    this.authService.logout();
  }


  onSubmit() {
    this.loading.set(true);
    this.errorMsg.set(null);

    this.authService.login(this.email.trim(), this.password).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/home']);
      },
      error: (err: Error) => {
        this.errorMsg.set(err.message);
        this.loading.set(false);
      }
    })
  }
  createAccount() {
    this.router.navigate(['/createAccount'])
  }

}
