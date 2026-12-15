import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-create-account',
  styleUrl: './create-account.css',
  templateUrl: './create-account.html',
})
export class CreateAccount {

  email = '';
  password = '';
  passwordConfirm = '';
  errorMsg = signal<string | null>(null);


  areTheSame = signal<boolean>(false);

  onSubmit() {
    console.log('funciona', this.password, this.email)
  }


}
