import { User } from './user.type';

export interface Order {
  _id: string;
  orderID: string;
  status: 'Pending' | 'Paid' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: {
    fullName: string;
    phone: string;
    city: string;
    street: string;
    country: string;
  };
  user: User;
  items: {
    product: {
      title: string;
      price: number;
      images: string[];
    };
    quantity: number;
    price: number;
    subtotal: number;
  }[];
  totalPrice: number;
  createdAt: string;
}
