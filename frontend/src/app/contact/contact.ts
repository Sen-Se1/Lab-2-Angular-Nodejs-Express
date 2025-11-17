import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  contact = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit() {
    console.log('Contact Form Data:', this.contact);
    alert('Your message has been sent successfully!');
    this.contact = { name: '', email: '', subject: '', message: '' };
  }
}
