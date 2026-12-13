import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { GuestlayoutComponent } from './layout/guestlayout/guestlayout.component';
import { UserlayoutComponent } from './layout/userlayout/userlayout.component';
import { AdminlayoutComponent } from './layout/adminlayout/adminlayout.component';

import { GuestHomeComponent } from './guest/home/home.component';
import { GuestContactusComponent } from './guest/contactus/contactus.component';
import { AboutFactoryComponent } from './guest/about-factory/about-factory.component';
import { FarmerRegistrationComponent } from './guest/farmer-registration/farmer-registration.component';
import { GuestMilkProductComponent } from './guest/milk-product/milk-product.component';
import { LoginComponent } from './guest/login/login.component';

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

@NgModule({
  declarations: [
    AppComponent,
    GuestlayoutComponent, UserlayoutComponent, AdminlayoutComponent,
    GuestHomeComponent, GuestContactusComponent, AboutFactoryComponent, FarmerRegistrationComponent, GuestMilkProductComponent, LoginComponent,
    UserHomeComponent, UserProductComponent, MyCartComponent, MyOrdersComponent, UserFeedbackComponent, UserOffersComponent, UserProfileComponent, UserCheckoutComponent, UserSubscriptionComponent, UserContactUsComponent, UserPaymentComponent, UserLogoutComponent,
    AdminDashboardComponent, TotalCustomerComponent, TotalOrderComponent, PendingOrdersComponent, TotalSalesComponent, AdminSubscriptionComponent, AdminPaymentsComponent, AdminProductsComponent, AdminFeedbackComponent, AdminLogoutComponent
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
