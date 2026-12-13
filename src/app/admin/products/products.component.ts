import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { MilkProduct } from '../../models/dairy.models';

@Component({
  selector: 'app-admin-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class AdminProductsComponent implements OnInit {
  prod: MilkProduct = {
    name: '',
    category: 'Fresh Milk',
    price: 60,
    unit: '1 Liter',
    fatPercentage: '4.0%',
    stock: 100,
    image: '/images/milk-pack.svg',
    description: 'Pure and fresh dairy product from Sakas Milk Factory.'
  };
  products: MilkProduct[] = [];

  constructor(private api: AuthApiService) {}

  ngOnInit() {
    this.api.getProducts().subscribe({ next: (d) => (this.products = d) });
  }

  add() {
    this.api.addProduct(this.prod).subscribe({
      next: (s) => {
        this.products.unshift(s);
        this.prod.name = '';
      }
    });
  }

  del(id?: string) {
    if (!id) return;
    this.api.deleteProduct(id).subscribe({
      next: () => (this.products = this.products.filter((x) => x._id !== id))
    });
  }
}
