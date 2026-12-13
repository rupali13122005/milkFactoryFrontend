import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { SubscriptionItem } from '../../models/dairy.models';

@Component({
  selector: 'app-user-subscription',
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css']
})
export class UserSubscriptionComponent implements OnInit {
  user = this.api.getCurrentUser();
  form = {
    productName: 'Sakas Farm Fresh Cow Milk',
    planType: 'Daily Morning' as 'Daily Morning' | 'Daily Evening' | 'Weekly' | 'Monthly',
    litersPerDay: 1
  };
  list: SubscriptionItem[] = [];
  msg = '';

  constructor(private api: AuthApiService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.getSubscriptions(this.user?.email).subscribe({ next: (d) => (this.list = d) });
  }

  subscribe() {
    const rate = this.form.productName.includes('Buffalo') ? 72 : 58;
    const monthlyAmount = rate * Number(this.form.litersPerDay) * 30;
    this.api.createSubscription({
      userEmail: this.user?.email || 'guest@sakasmilk.com',
      userName: this.user?.name || 'Customer',
      productName: this.form.productName,
      planType: this.form.planType,
      litersPerDay: Number(this.form.litersPerDay),
      monthlyAmount,
      status: 'Active'
    }).subscribe({
      next: (created) => {
        this.list.unshift(created);
        this.msg = 'Milk subscription activated!';
      }
    });
  }
}
