import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { MilkProduct } from '../../models/dairy.models';

@Component({
  selector: 'app-guest-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class GuestHomeComponent implements OnInit {
  categories = [
    { icon: '🥛', title: 'Fresh Cow & Buffalo Milk', desc: 'Morning & evening pure farm milk' },
    { icon: '🧈', title: 'Pure Desi Ghee', desc: 'Traditional aromatic cow & buffalo ghee' },
    { icon: '🧀', title: 'Fresh Malai Paneer', desc: 'Soft, hygienic daily cottage cheese' },
    { icon: '🥣', title: 'Dahi, Chaas & Lassi', desc: 'Thick probiotic curd & buttermilk' }
  ];

  featuredProducts: MilkProduct[] = [];

  constructor(private api: AuthApiService) {}

  ngOnInit() {
    this.api.getProducts().subscribe({
      next: (data) => (this.featuredProducts = data.slice(0, 4)),
      error: () => (this.featuredProducts = [])
    });
  }
}
