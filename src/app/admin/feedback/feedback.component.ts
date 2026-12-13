import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { FeedbackItem } from '../../models/dairy.models';

@Component({
  selector: 'app-admin-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class AdminFeedbackComponent implements OnInit {
  feedbacks: FeedbackItem[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    this.api.getFeedbacks().subscribe({ next: (d) => (this.feedbacks = d) });
  }
  markReviewed(f: FeedbackItem) {
    if (!f._id) return;
    this.api.updateFeedbackStatus(f._id, 'Reviewed').subscribe({
      next: (u) => (f.status = u.status)
    });
  }
}
