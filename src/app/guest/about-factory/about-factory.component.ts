import { Component } from '@angular/core';

@Component({
  selector: 'app-about-factory',
  templateUrl: './about-factory.component.html',
  styleUrls: ['./about-factory.component.css']
})
export class AboutFactoryComponent {
  stats = [
    { value: '2010', label: 'Trusted Dairy Legacy' },
    { value: '15,000+ L', label: 'Daily Milk Collection' },
    { value: '1,200+', label: 'Associated Farmers' },
    { value: '4°C', label: 'Cold-Chain Chilling' }
  ];
  pillars = [
    { icon: '🎯', title: 'Our Vision', desc: 'Deliver pure farm milk and dairy products with modern digital transparency.' },
    { icon: '💚', title: 'Our Mission', desc: 'Strict hygiene, Fat & SNF testing, and timely home delivery.' },
    { icon: '🤝', title: 'Customer Trust', desc: 'Daily subscription plans, fair pricing, and instant order tracking.' }
  ];
}
