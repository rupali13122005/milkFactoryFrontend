import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { SubscriptionItem } from '../../models/dairy.models';

@Component({
  selector: 'app-admin-subscription',
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css']
})
export class AdminSubscriptionComponent implements OnInit {
  subs: SubscriptionItem[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    this.api.getSubscriptions().subscribe({ next: (d) => (this.subs = d) });
  }
  toggleStatus(s: SubscriptionItem) {
    if (!s._id) return;
    const nextStatus = s.status === 'Active' ? 'Paused' : 'Active';
    this.api.updateSubscriptionStatus(s._id, nextStatus).subscribe({
      next: (u) => (s.status = u.status)
    });
  }
}
