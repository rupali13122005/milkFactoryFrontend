import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  form = { email: '', password: '' };
  errMsg = '';
  infoMsg = '';

  constructor(
    private api: AuthApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const reg = this.route.snapshot.queryParamMap.get('registered');
    const email = this.route.snapshot.queryParamMap.get('email');
    if (email) this.form.email = email;
    if (reg === '1') {
      this.infoMsg = 'Registration successful! Please enter your password and Login.';
    }
  }

  login() {
    this.errMsg = '';
    this.api.login(this.form).subscribe({
      next: (res) => {
        this.api.setSession(res);
        const role = res?.user?.role;
        this.router.navigate([role === 'admin' ? '/admin/dashboard' : '/user/home']);
      },
      error: (e) => {
        this.errMsg = e?.error?.message || 'Invalid credentials.';
      }
    });
  }
}
