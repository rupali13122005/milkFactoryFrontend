import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { OrderItem } from '../../models/dairy.models';

@Component({
  selector: 'app-my-orders',
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css']
})
export class MyOrdersComponent implements OnInit {
  orders: OrderItem[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    const email = this.api.getCurrentUser()?.email;
    this.api.getOrders(email).subscribe({ next: (d) => (this.orders = d) });
  }
}
