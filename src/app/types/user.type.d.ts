export interface User {
  id: string;
  _id: string;
  name: string;
  email: string;
  wallet: number;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  location: string;
  role: 'admin' | 'user';
  isBan: boolean;
  avatar: string;
  createdAt: string;
}
