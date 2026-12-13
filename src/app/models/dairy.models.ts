export interface UserSession {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: 'guest' | 'user' | 'admin';
  token?: string;
}

export interface MilkProduct {
  _id?: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  fatPercentage: string;
  stock: number;
  image: string;
  description: string;
}

export interface CartItem {
  product: MilkProduct;
  quantity: number;
}

export interface OrderItem {
  _id?: string;
  userEmail: string;
  userName: string;
  phone?: string;
  address: string;
  items: {
    productId?: string;
    name: string;
    price: number;
    quantity: number;
    unit: string;
  }[];
  totalAmount: number;
  paymentMode: 'UPI' | 'Cash on Delivery' | 'Card';
  paymentStatus: 'Paid' | 'Pending';
  orderStatus: 'Pending' | 'Delivered' | 'Cancelled';
  createdAt?: string;
}

export interface SubscriptionItem {
  _id?: string;
  userEmail: string;
  userName: string;
  productName: string;
  planType: 'Daily Morning' | 'Daily Evening' | 'Weekly' | 'Monthly';
  litersPerDay: number;
  monthlyAmount: number;
  status: 'Active' | 'Paused' | 'Cancelled';
  startDate?: string;
}

export interface FeedbackItem {
  _id?: string;
  name: string;
  email: string;
  rating: number;
  message: string;
  status?: string;
  createdAt?: string;
}

export interface EnquiryItem {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status?: string;
}
