import { User } from './user.type';

export interface Testimonial {
  _id:string,
  rating: number;
  comment: string;
  isApproved: boolean;
  isDeleted: boolean;
  user: User;
  createdAt: Date;
}
