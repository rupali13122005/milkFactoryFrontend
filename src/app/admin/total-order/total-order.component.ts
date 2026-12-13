import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { OrderItem } from '../../models/dairy.models';

@Component({
  selector: 'app-total-order',
  templateUrl: './total-order.component.html',
  styleUrls: ['./total-order.component.css']
})
export class TotalOrderComponent implements OnInit {
  orders: OrderItem[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    this.api.getOrders().subscribe({ next: (d) => (this.orders = d) });
  }
}
