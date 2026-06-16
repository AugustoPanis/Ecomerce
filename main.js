import { Router } from './routes/Router.js';
import './controller/index.js';
import { updateNavUser } from './views/index.js';
import { CartService } from './service/CartService.js';

function updateCartBadge() {
  const badge = document.querySelector('.cart-badge');
  if (badge) {
    const count = CartService.getCount();
    badge.textContent = count || '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateNavUser();
  updateCartBadge();
  Router.init();
});
