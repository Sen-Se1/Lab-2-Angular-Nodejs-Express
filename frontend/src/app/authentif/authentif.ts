import { Component } from '@angular/core';

@Component({
  selector: 'app-authentif',
  standalone: false,
  templateUrl: './authentif.html',
  styleUrl: './authentif.scss',
})
export class Authentif {
  email: string = '';
  password: string = '';

  onLogin() {
    console.log('Email:', this.email);
    console.log('Password:', this.password);
  }
}
