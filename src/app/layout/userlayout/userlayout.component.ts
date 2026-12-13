import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-userlayout',
  templateUrl: './userlayout.component.html',
  styleUrls: ['./userlayout.component.css']
})
export class UserlayoutComponent {
  userName = this.authApi.getCurrentUser()?.name || 'Dairy Customer';

  constructor(
    private authApi: AuthApiService,
    public cart: CartService,
    private router: Router
  ) {}

  logout() {
    this.authApi.clearSession();
    this.router.navigate(['/guest/home']);
  }
}
