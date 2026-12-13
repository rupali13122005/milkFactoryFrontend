import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-user-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class UserCheckoutComponent {
  user = this.api.getCurrentUser();
  form = {
    userName: this.user?.name || '',
    userEmail: this.user?.email || '',
    phone: this.user?.phone || '',
    address: this.user?.address || 'Kolhapur, Maharashtra',
    paymentMode: 'UPI' as 'UPI' | 'Cash on Delivery' | 'Card'
  };
  errMsg = '';

  constructor(
    private api: AuthApiService,
    public cart: CartService,
    private router: Router
  ) {}

  placeOrder() {
    if (this.cart.getItems().length === 0) {
      this.errMsg = 'Your cart is empty. Please add products first.';
      return;
    }
    const items = this.cart.getItems().map((i) => ({
      productId: i.product._id || '',
      name: i.product.name,
      price: i.product.price,
      quantity: i.quantity,
      unit: i.product.unit
    }));

    this.api.createOrder({
      userName: this.form.userName,
      userEmail: this.form.userEmail,
      phone: this.form.phone,
      address: this.form.address,
      items,
      totalAmount: this.cart.getFinalTotal(),
      paymentMode: this.form.paymentMode,
      paymentStatus: this.form.paymentMode === 'Cash on Delivery' ? 'Pending' : 'Paid',
      orderStatus: 'Pending'
    }).subscribe({
      next: () => {
        this.cart.clearCart();
        this.router.navigate(['/user/payment'], { queryParams: { placed: '1' } });
      },
      error: (e) => {
        this.errMsg = e?.error?.message || 'Failed to place order.';
      }
    });
  }
}
