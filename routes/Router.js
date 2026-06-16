import { renderHome, renderProductList, renderProductDetail, renderCart, renderOrders, renderLogin, renderRegister, renderAdminProducts } from '../views/index.js';

export const Router = {
  routes: {
    'home':     () => renderHome(),
    'produtos': (cat) => renderProductList(cat),
    'produto':  (id) => renderProductDetail(id),
    'carrinho': () => renderCart(),
    'pedidos':  () => renderOrders(),
    'login':    () => renderLogin(),
    'registro': () => renderRegister(),
    'admin':    () => renderAdminProducts(),
  },

  navigate(route, param = '') {
    const hash = param ? `#${route}/${param}` : `#${route}`;
    window.location.hash = hash;
    this._setActive(route);
  },

  _setActive(route) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const active = document.querySelector(`.nav-link[data-route="${route}"]`);
    if (active) active.classList.add('active');
  },

  resolve() {
    const hash = window.location.hash.slice(1) || 'home';
    const [route, param] = hash.split('/');
    this._setActive(route);
    const handler = this.routes[route] || this.routes['home'];
    handler(param || '');
    window.scrollTo(0, 0);
  },

  init() {
    window.addEventListener('hashchange', () => this.resolve());
    this.resolve();
  },
};

// Expose globally for inline onclick handlers
window.Router = Router;
