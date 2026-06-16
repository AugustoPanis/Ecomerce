import { UserService } from '../service/UserService.js';
import { CartService } from '../service/CartService.js';
import { updateNavUser } from '../views/index.js';
import { Router } from '../routes/Router.js';
import { CartView } from '../views/index.js';

export const AuthController = {
  logout() {
    UserService.logout();
    updateNavUser();
    Router.navigate('home');
  },
};

window.AuthController = AuthController;
window.CartView = CartView;
