import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit{
  ngOnInit(): void {

    this.user.set(this.logOutService.currentUser()?.name)
  }
  private router = inject(Router);
  private logOutService = inject(Auth);

  user = signal<string | undefined>(undefined)

  exit() {
    this.logOutService.logout();
    this.router.navigate(['login']);
  }
  move() {
    this.router.navigate(['inventory'])
  }
}
