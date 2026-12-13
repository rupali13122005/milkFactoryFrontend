import { Component, OnInit } from '@angular/core';
import { AuthApiService } from '../../services/auth-api.service';
import { MilkProduct } from '../../models/dairy.models';

@Component({
  selector: 'app-guest-milk-product',
  templateUrl: './milk-product.component.html',
  styleUrls: ['./milk-product.component.css']
})
export class GuestMilkProductComponent implements OnInit {
  products: MilkProduct[] = [];
  constructor(private api: AuthApiService) {}
  ngOnInit() {
    this.api.getProducts().subscribe({ next: (d) => (this.products = d), error: () => (this.products = []) });
  }
  getImage(p: any) {
  const name = p.name.toLowerCase();
  if (name.includes('panir')) return '/images/panir.jpg';
  if (name.includes('chees')) return '/images/chees.jpg';
  if (name.includes('curd')) return '/images/curd.jpg';
  if (name.includes('butter')) return '/images/butter.jpg';
  if (name.includes('pedhe')) return '/images/pedhe.jpg';
  if (name.includes('ice crem')) return '/images/ice crem.jpg';
  if (name.includes('basundi')) return '/images/basundi.jpg';
  if (name.includes('rasmalai')) return '/images/rasmalai.jpg';
  if (name.includes('shrikhand')) return '/images/shrikhand.jpg';
  if (name.includes('milk')) return '/images/fresh-milk.jpg';
  return '/images/panir.jpg';
}
}
