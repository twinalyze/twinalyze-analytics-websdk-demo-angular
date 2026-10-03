import { Routes } from '@angular/router';

import { AccountComponent } from './pages/account.component';
import { CartComponent } from './pages/cart.component';
import { CheckoutComponent } from './pages/checkout.component';
import { HomeComponent } from './pages/home.component';
import { LoginComponent } from './pages/login.component';
import { ProductDetailComponent } from './pages/product-detail.component';
import { ProductsComponent } from './pages/products.component';
import { SignupComponent } from './pages/signup.component';
import { TestingLabComponent } from './pages/testing-lab.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Velora Market',
  },
  {
    path: 'products',
    component: ProductsComponent,
    title: 'Products | Velora Market',
  },
  {
    path: 'products/:slug',
    component: ProductDetailComponent,
    title: 'Product | Velora Market',
  },
  {
    path: 'cart',
    component: CartComponent,
    title: 'Cart | Velora Market',
  },
  {
    path: 'checkout',
    component: CheckoutComponent,
    title: 'Checkout | Velora Market',
  },
  {
    path: 'signup',
    component: SignupComponent,
    title: 'Signup | Velora Market',
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login | Velora Market',
  },
  {
    path: 'account',
    component: AccountComponent,
    title: 'Account | Velora Market',
  },
  {
    path: 'testing-lab',
    component: TestingLabComponent,
    title: 'Testing Lab | Velora Market',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
