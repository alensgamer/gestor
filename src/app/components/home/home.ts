import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private router = inject(Router);
  private logOutService = inject(Auth);

  exit() {
    this.logOutService.logout();
    this.router.navigate(['login']);
  }
  move() {
    this.router.navigate(['inventory'])
  }
}
