import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { OrderItem } from '../../models/dairy.models';

@Component({
  selector: 'app-pending-orders',
  templateUrl: './pending-orders.component.html',
  styleUrls: ['./pending-orders.component.css']
})
export class PendingOrdersComponent implements OnInit {
  pending: OrderItem[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    this.api.getOrders().subscribe({
      next: (d) => (this.pending = d.filter((o) => o.orderStatus === 'Pending'))
    });
  }
  markDelivered(o: OrderItem) {
    if (!o._id) return;
    this.api.updateOrderStatus(o._id, { orderStatus: 'Delivered' }).subscribe({
      next: () => (this.pending = this.pending.filter((x) => x._id !== o._id))
    });
  }
}
