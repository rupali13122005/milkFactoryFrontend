import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { CartService } from '../../services/cart.service';
import { MilkProduct } from '../../models/dairy.models';

@Component({
  selector: 'app-user-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class UserHomeComponent implements OnInit {
  categories = [
    { icon: '🥛', title: 'Fresh Cow & Buffalo Milk', desc: 'Morning & evening pure farm milk' },
    { icon: '🧈', title: 'Pure Desi Ghee', desc: 'Traditional aromatic cow & buffalo ghee' },
    { icon: '🧀', title: 'Fresh Malai Paneer', desc: 'Soft, hygienic daily cottage cheese' },
    { icon: '🥣', title: 'Dahi, Chaas & Lassi', desc: 'Thick probiotic curd & buttermilk' }
  ];

  featuredProducts: MilkProduct[] = [];
  addedMsg = '';

  constructor(private api: AuthApiService, private cart: CartService) {}

  ngOnInit() {
    this.api.getProducts().subscribe({
      next: (data) => (this.featuredProducts = data.slice(0, 4)),
      error: () => (this.featuredProducts = [])
    });
  }

  add(p: MilkProduct) {
    this.cart.addToCart(p);
    this.addedMsg = `${p.name} added to cart!`;
    setTimeout(() => (this.addedMsg = ''), 2000);
  }
}
