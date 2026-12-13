import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { UserSession } from '../../models/dairy.models';

@Component({
  selector: 'app-total-customer',
  templateUrl: './total-customer.component.html',
  styleUrls: ['./total-customer.component.css']
})
export class TotalCustomerComponent implements OnInit {
  customers: UserSession[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    this.api.getCustomers().subscribe({ next: (d) => (this.customers = d) });
  }
}
