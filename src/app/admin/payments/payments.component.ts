import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { OrderItem } from '../../models/dairy.models';

@Component({
  selector: 'app-admin-payments',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css']
})
export class AdminPaymentsComponent implements OnInit {
  orders: OrderItem[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    this.api.getOrders().subscribe({ next: (d) => (this.orders = d) });
  }
  markPaid(o: OrderItem) {
    if (!o._id) return;
    this.api.updateOrderStatus(o._id, { paymentStatus: 'Paid' }).subscribe({
      next: (u) => (o.paymentStatus = u.paymentStatus)
    });
  }
}
