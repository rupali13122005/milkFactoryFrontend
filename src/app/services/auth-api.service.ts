import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  MilkProduct,
  OrderItem,
  SubscriptionItem,
  FeedbackItem,
  EnquiryItem,
  UserSession
} from '../models/dairy.models';

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  setSession(res: any) {
    if (res && res.user) localStorage.setItem('sakas_user', JSON.stringify(res.user));
    if (res && res.token) localStorage.setItem('sakas_token', res.token);
  }

  getCurrentUser(): UserSession | null {
    const raw = localStorage.getItem('sakas_user');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as UserSession;
    } catch {
      return null;
    }
  }

  clearSession() {
    localStorage.removeItem('sakas_user');
    localStorage.removeItem('sakas_token');
  }

  // Auth & Profile
  register(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, payload);
  }

  login(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, payload);
  }

  getCustomers(): Observable<UserSession[]> {
    return this.http.get<UserSession[]>(`${this.apiUrl}/customers`);
  }

  updateProfile(payload: any): Observable<UserSession> {
    return this.http.put<UserSession>(`${this.apiUrl}/profile`, payload);
  }

  // Products
  getProducts(): Observable<MilkProduct[]> {
    return this.http.get<MilkProduct[]>(`${this.apiUrl}/products`);
  }

  addProduct(payload: MilkProduct): Observable<MilkProduct> {
    return this.http.post<MilkProduct>(`${this.apiUrl}/products`, payload);
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }

  // Orders & Payments
  getOrders(email?: string): Observable<OrderItem[]> {
    const q = email ? `?email=${encodeURIComponent(email)}` : '';
    return this.http.get<OrderItem[]>(`${this.apiUrl}/orders${q}`);
  }

  createOrder(payload: OrderItem): Observable<OrderItem> {
    return this.http.post<OrderItem>(`${this.apiUrl}/orders`, payload);
  }

  updateOrderStatus(id: string, payload: { orderStatus?: string; paymentStatus?: string }): Observable<OrderItem> {
    return this.http.patch<OrderItem>(`${this.apiUrl}/orders/${id}`, payload);
  }

  // Subscriptions
  getSubscriptions(email?: string): Observable<SubscriptionItem[]> {
    const q = email ? `?email=${encodeURIComponent(email)}` : '';
    return this.http.get<SubscriptionItem[]>(`${this.apiUrl}/subscriptions${q}`);
  }

  createSubscription(payload: SubscriptionItem): Observable<SubscriptionItem> {
    return this.http.post<SubscriptionItem>(`${this.apiUrl}/subscriptions`, payload);
  }

  updateSubscriptionStatus(id: string, status: string): Observable<SubscriptionItem> {
    return this.http.patch<SubscriptionItem>(`${this.apiUrl}/subscriptions/${id}`, { status });
  }

  // Feedback
  getFeedbacks(): Observable<FeedbackItem[]> {
    return this.http.get<FeedbackItem[]>(`${this.apiUrl}/feedbacks`);
  }

  createFeedback(payload: FeedbackItem): Observable<FeedbackItem> {
    return this.http.post<FeedbackItem>(`${this.apiUrl}/feedbacks`, payload);
  }

  updateFeedbackStatus(id: string, status: string): Observable<FeedbackItem> {
    return this.http.patch<FeedbackItem>(`${this.apiUrl}/feedbacks/${id}`, { status });
  }

  // Enquiries
  addEnquiry(payload: EnquiryItem): Observable<any> {
    return this.http.post(`${this.apiUrl}/enquiries`, payload);
  }
}
