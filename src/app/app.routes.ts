import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Faq } from './pages/faq/faq';
import { ContactUs } from './pages/contact-us/contact-us';
import { Cart } from './pages/cart/cart';
import { AdminPanel } from './pages/admin/admin-panel/admin-panel';
import { AdminProducts } from './pages/admin/admin-products/admin-products';
import { AdminTestimonials } from './pages/admin/admin-testimonials/admin-testimonials';
import { AdminOrders } from './pages/admin/admin-orders/admin-orders';
import { AdminCustomers } from './pages/admin/admin-customers/admin-customers';
import { AdminReports } from './pages/admin/admin-reports/admin-reports';
import { SignIn } from './pages/sign-in/sign-in';
import { SignUp } from './pages/sign-up/sign-up';
import { ProductDetails } from './pages/product-details/product-details';
import { Orders } from './orders/orders';
import { Verification } from './pages/verification/verification';
import { verificationGuard } from './guards/verification.guard';
import { Profile } from './pages/profile/profile';
import { NotFound } from './pages/not-found/not-found';
import { Products } from './pages/products/products';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'signin',
    component: SignIn,
  },
  {
    path: 'verification',
    component: Verification,
    canActivate: [verificationGuard],
  },
  {
    path: 'signup',
    component: SignUp,
  },
  {
    path: 'faq',
    component: Faq,
  },
  {
    path: 'profile',
    component: Profile,
  },
  {
    path: 'product/:slug',
    component: ProductDetails,
  },
  {
    path: 'orders',
    component: Orders,
    canActivate: [authGuard],
  },
  {
    path: 'contact-us',
    component: ContactUs,
  },
  {
    path: 'cart',
    component: Cart,
    canActivate: [authGuard],
  },
  {
    path: 'products',
    component: Products,
  },
  {
    path: 'admin/dashboard',
    component: AdminPanel,
    canActivate: [authGuard],
  },
  {
    path: 'admin/orders',
    component: AdminOrders,
    canActivate: [authGuard],
  },
  {
    path: 'admin/products',
    component: AdminProducts,
    canActivate: [authGuard],
  },
  {
    path: 'admin/testimonials',
    component: AdminTestimonials,
    canActivate: [authGuard],
  },
  {
    path: 'admin/reports',
    component: AdminReports,
    canActivate: [authGuard],
  },
  {
    path: 'admin/customers',
    component: AdminCustomers,
    canActivate: [authGuard],
  },
  {
    path: 'not-found',
    component: NotFound,
  },
  {
    path: '**',
    redirectTo: 'not-found',
  },
];
