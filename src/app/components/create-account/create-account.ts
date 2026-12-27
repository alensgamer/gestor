import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { User } from '../../models/user.model';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-create-account',
  styleUrl: './create-account.css',
  templateUrl: './create-account.html',
})
export class CreateAccount implements OnInit{

  private authService = inject(Auth);
  private router = inject(Router);

  email = '';
  password = '';
  name = '';
  passwordConfirm = '';
  errorMsg = signal<string | null>(null);


  areTheSame = signal<Boolean>(false);

  ngOnInit(): void {
    this.authService.logout();
  }

  onSubmit() {
    this.errorMsg.set(null)

    if (this.email.includes('@gmail.com') && this.password === this.passwordConfirm) {
      console.log('se puede agregar')

      const newUser: User = {
        email: this.email,
        password: this.password,
        name: this.name
      }

      this.authService.createUser(newUser).subscribe({
        next: (createdUser) => {
          console.log('Usuario creado.', createdUser)

          setTimeout(() => {
            this.router.navigate(['login']);
          }, 5000);
          alert('usuario creado correctamente, regresando a login en 5 segundos')


        },
        error: (err: Error) => {
          console.error(err.message);
        }
      })




    } else {
      console.log('no se puede')
      this.errorMsg.set('Correo Incorrecto o Contraseñas no coinciden.')
    }
  }

  return() {
    this.router.navigate(['login'])
  }


}
