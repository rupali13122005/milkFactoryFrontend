import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-farmer-registration',
  templateUrl: './farmer-registration.component.html',
  styleUrls: ['./farmer-registration.component.css']
})
export class FarmerRegistrationComponent {
  form = { name: '', email: '', phone: '', address: '', password: '', role: 'user' };
  msg = '';
  isErr = false;

  constructor(private api: AuthApiService, private router: Router) {}

  register() {
    this.isErr = false;
    this.msg = '';
    this.api.register(this.form).subscribe({
      next: () => {
        this.api.clearSession();
        this.router.navigate(['/guest/login'], {
          queryParams: { registered: '1', email: this.form.email }
        });
      },
      error: (e) => {
        this.isErr = true;
        this.msg = e?.error?.message || 'Registration failed.';
      }
    });
  }
}
