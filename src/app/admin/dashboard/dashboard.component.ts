import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  totalCustomers = 0;
  totalOrders = 0;
  pendingOrders = 0;
  totalSales = 0;
  totalSubscriptions = 0;
  totalProducts = 0;
  totalFeedbacks = 0;

  constructor(private api: AuthApiService) {}

  ngOnInit() {
    this.api.getCustomers().subscribe({ next: (d) => (this.totalCustomers = d.length) });
    this.api.getOrders().subscribe({
      next: (d) => {
        this.totalOrders = d.length;
        this.pendingOrders = d.filter((o) => o.orderStatus === 'Pending').length;
        this.totalSales = d.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
      }
    });
    this.api.getSubscriptions().subscribe({ next: (d) => (this.totalSubscriptions = d.length) });
    this.api.getProducts().subscribe({ next: (d) => (this.totalProducts = d.length) });
    this.api.getFeedbacks().subscribe({ next: (d) => (this.totalFeedbacks = d.length) });
  }
}
