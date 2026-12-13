import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { GuestlayoutComponent } from './layout/guestlayout/guestlayout.component';
import { UserlayoutComponent } from './layout/userlayout/userlayout.component';
import { AdminlayoutComponent } from './layout/adminlayout/adminlayout.component';

// Guest
import { GuestHomeComponent } from './guest/home/home.component';
import { GuestContactusComponent } from './guest/contactus/contactus.component';
import { AboutFactoryComponent } from './guest/about-factory/about-factory.component';
import { FarmerRegistrationComponent } from './guest/farmer-registration/farmer-registration.component';
import { GuestMilkProductComponent } from './guest/milk-product/milk-product.component';
import { LoginComponent } from './guest/login/login.component';

// User (12 components)
import { UserHomeComponent } from './user/home/home.component';
import { UserProductComponent } from './user/product/product.component';
import { MyCartComponent } from './user/my-cart/my-cart.component';
import { MyOrdersComponent } from './user/my-orders/my-orders.component';
import { UserFeedbackComponent } from './user/feedback/feedback.component';
import { UserOffersComponent } from './user/offers/offers.component';
import { UserProfileComponent } from './user/profile/profile.component';
import { UserCheckoutComponent } from './user/checkout/checkout.component';
import { UserSubscriptionComponent } from './user/subscription/subscription.component';
import { UserContactUsComponent } from './user/contact-us/contact-us.component';
import { UserPaymentComponent } from './user/payment/payment.component';
import { UserLogoutComponent } from './user/logout/logout.component';

// Admin (10 components)
import { AdminDashboardComponent } from './admin/dashboard/dashboard.component';
import { TotalCustomerComponent } from './admin/total-customer/total-customer.component';
import { TotalOrderComponent } from './admin/total-order/total-order.component';
import { PendingOrdersComponent } from './admin/pending-orders/pending-orders.component';
import { TotalSalesComponent } from './admin/total-sales/total-sales.component';
import { AdminSubscriptionComponent } from './admin/subscription/subscription.component';
import { AdminPaymentsComponent } from './admin/payments/payments.component';
import { AdminProductsComponent } from './admin/products/products.component';
import { AdminFeedbackComponent } from './admin/feedback/feedback.component';
import { AdminLogoutComponent } from './admin/logout/logout.component';

const routes: Routes = [
  { path: '', redirectTo: 'guest/home', pathMatch: 'full' },
  {
    path: 'guest',
    component: GuestlayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: GuestHomeComponent },
      { path: 'contactus', component: GuestContactusComponent },
      { path: 'about-factory', component: AboutFactoryComponent },
      { path: 'farmer-registration', component: FarmerRegistrationComponent },
      { path: 'milk-product', component: GuestMilkProductComponent },
      { path: 'login', component: LoginComponent }
    ]
  },
  {
    path: 'user',
    component: UserlayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: UserHomeComponent },
      { path: 'product', component: UserProductComponent },
      { path: 'my-cart', component: MyCartComponent },
      { path: 'my-orders', component: MyOrdersComponent },
      { path: 'feedback', component: UserFeedbackComponent },
      { path: 'offers', component: UserOffersComponent },
      { path: 'profile', component: UserProfileComponent },
      { path: 'checkout', component: UserCheckoutComponent },
      { path: 'subscription', component: UserSubscriptionComponent },
      { path: 'contact-us', component: UserContactUsComponent },
      { path: 'payment', component: UserPaymentComponent },
      { path: 'logout', component: UserLogoutComponent }
    ]
  },
  {
    path: 'admin',
    component: AdminlayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'total-customer', component: TotalCustomerComponent },
      { path: 'total-order', component: TotalOrderComponent },
      { path: 'pending-orders', component: PendingOrdersComponent },
      { path: 'total-sales', component: TotalSalesComponent },
      { path: 'subscription', component: AdminSubscriptionComponent },
      { path: 'payments', component: AdminPaymentsComponent },
      { path: 'products', component: AdminProductsComponent },
      { path: 'feedback', component: AdminFeedbackComponent },
      { path: 'logout', component: AdminLogoutComponent }
    ]
  },
  { path: '**', redirectTo: 'guest/home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
