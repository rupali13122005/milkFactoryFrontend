import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-user-offers',
  templateUrl: './offers.component.html',
  styleUrls: ['./offers.component.css']
})
export class UserOffersComponent {
  offers = [
    { code: 'SAKAS10', title: '10% Off on Dairy Orders', desc: 'Get flat 10% discount on your cart total.', percent: 10 },
    { code: 'PURE15', title: '15% Off on Ghee & Paneer', desc: 'Special festive savings on pure ghee and fresh paneer.', percent: 15 },
    { code: 'MILK20', title: '20% First Subscription Bonus', desc: 'Save 20% on your first monthly dairy bundle.', percent: 20 }
  ];

  constructor(private cart: CartService, private router: Router) {}

  apply(code: string, percent: number) {
    this.cart.applyOffer(code, percent);
    this.router.navigate(['/user/my-cart']);
  }
}
