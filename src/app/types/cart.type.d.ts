import { Product } from './product.type';

interface Cart {
  products: {
    product: Product;
    quantity: number;
    hasPriceConflict: boolean;
    cartPrice: number;
  }[];
  totalPrice: number;
}
