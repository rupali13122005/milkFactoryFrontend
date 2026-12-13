import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-adminlayout',
  templateUrl: './adminlayout.component.html',
  styleUrls: ['./adminlayout.component.css']
})
export class AdminlayoutComponent {
  adminName = this.authApi.getCurrentUser()?.name || 'Sakas Admin';
  constructor(private authApi: AuthApiService, private router: Router) {}
  logout() {
    this.authApi.clearSession();
    this.router.navigate(['/guest/home']);
  }
}
