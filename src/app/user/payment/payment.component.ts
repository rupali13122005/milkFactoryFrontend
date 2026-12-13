import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';
import { OrderItem } from '../../models/dairy.models';

@Component({
  selector: 'app-user-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class UserPaymentComponent implements OnInit {
  orders: OrderItem[] = [];
  msg = '';

  constructor(private api: AuthApiService, private route: ActivatedRoute) {}

  ngOnInit() {
    if (this.route.snapshot.queryParamMap.get('placed') === '1') {
      this.msg = 'Order placed successfully! Your payment and order details are recorded below.';
    }
    this.load();
  }

  load() {
    const email = this.api.getCurrentUser()?.email;
    this.api.getOrders(email).subscribe({ next: (d) => (this.orders = d) });
  }

  payNow(o: OrderItem) {
    if (!o._id) return;
    this.api.updateOrderStatus(o._id, { paymentStatus: 'Paid' }).subscribe({
      next: (u) => {
        o.paymentStatus = u.paymentStatus;
        this.msg = 'Payment completed via UPI!';
      }
    });
  }
}
