import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { FeedbackItem } from '../../models/dairy.models';

@Component({
  selector: 'app-user-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class UserFeedbackComponent implements OnInit {
  user = this.api.getCurrentUser();
  form = {
    name: this.user?.name || '',
    email: this.user?.email || '',
    rating: 5,
    message: ''
  };
  feedbacks: FeedbackItem[] = [];
  msg = '';

  constructor(private api: AuthApiService) {}

  ngOnInit() {
    this.api.getFeedbacks().subscribe({ next: (d) => (this.feedbacks = d) });
  }

  submit() {
    this.api.createFeedback(this.form).subscribe({
      next: (saved) => {
        this.feedbacks.unshift(saved);
        this.msg = 'Thank you for your feedback!';
        this.form.message = '';
      }
    });
  }
}
