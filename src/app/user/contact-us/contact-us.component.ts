import { Component } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-user-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class UserContactUsComponent {
  user = this.api.getCurrentUser();
  form = {
    name: this.user?.name || '',
    email: this.user?.email || '',
    phone: this.user?.phone || '',
    message: ''
  };
  msg = '';
  constructor(private api: AuthApiService) {}
  send() {
    this.api.addEnquiry(this.form).subscribe({
      next: () => { this.msg = 'Message sent to Sakas Milk Factory.'; this.form.message = ''; }
    });
  }
}
