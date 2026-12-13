import { Component } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-guest-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class GuestContactusComponent {
  form = { name: '', email: '', phone: '', message: '' };
  msg = '';
  constructor(private api: AuthApiService) {}
  send() {
    this.api.addEnquiry(this.form).subscribe({
      next: () => {
        this.msg = 'Enquiry submitted.';
        this.form = { name: '', email: '', phone: '', message: '' };
      }
    });
  }
}
