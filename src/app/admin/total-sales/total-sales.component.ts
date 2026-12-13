import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { OrderItem } from '../../models/dairy.models';

@Component({
  selector: 'app-total-sales',
  templateUrl: './total-sales.component.html',
  styleUrls: ['./total-sales.component.css']
})
export class TotalSalesComponent implements OnInit {
  orders: OrderItem[] = [];
  totalRevenue = 0;
  paidRevenue = 0;

  constructor(private api: AuthApiService) {}

  ngOnInit() {
    this.api.getOrders().subscribe({
      next: (d) => {
        this.orders = d;
        this.totalRevenue = d.reduce((s, o) => s + Number(o.totalAmount || 0), 0);
        this.paidRevenue = d.filter((o) => o.paymentStatus === 'Paid').reduce((s, o) => s + Number(o.totalAmount || 0), 0);
      }
    });
  }
}
