import { Component } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class UserProfileComponent {
  user = this.api.getCurrentUser();
  form = {
    name: this.user?.name || '',
    email: this.user?.email || '',
    phone: this.user?.phone || '',
    address: this.user?.address || 'Kolhapur, Maharashtra'
  };
  msg = '';

  constructor(private api: AuthApiService) {}

  save() {
    this.api.updateProfile(this.form).subscribe({
      next: (updated) => {
        if (updated) {
          this.api.setSession({ user: updated });
        }
        this.msg = 'Profile updated successfully!';
      }
    });
  }
}
