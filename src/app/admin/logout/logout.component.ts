import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-admin-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.css']
})
export class AdminLogoutComponent implements OnInit {
  constructor(private api: AuthApiService, private router: Router) {}
  ngOnInit() {
    this.api.clearSession();
    this.router.navigate(['/guest/home']);
  }
}
