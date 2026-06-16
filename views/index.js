import { ProductService } from '../service/ProductService.js';
import { CartService }    from '../service/CartService.js';
import { OrderService }   from '../service/OrderService.js';
import { UserService }    from '../service/UserService.js';
import { Router } from '../routes/Router.js';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const el = id => document.getElementById(id);
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

function toast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast toast--${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('toast--show'));
  setTimeout(() => { t.classList.remove('toast--show'); setTimeout(() => t.remove(), 300); }, 2800);
}

function updateCartBadge() {
  const badge = document.querySelector('.cart-badge');
  if (badge) badge.textContent = CartService.getCount() || '';
}

function renderProductCard(p) {
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__image">${p.image}</div>
      <div class="product-card__body">
        <span class="product-card__category">${p.category}</span>
        <h3 class="product-card__name">${p.name}</h3>
        <div class="product-card__rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="reviews">(${p.reviews})</span>
        </div>
        <div class="product-card__footer">
          <span class="product-card__price">${p.formattedPrice}</span>
          <button class="btn btn--primary btn--sm btn-add-cart" data-id="${p.id}" ${p.inStock ? '' : 'disabled'}>
            ${p.inStock ? '+ Carrinho' : 'Esgotado'}
          </button>
        </div>
      </div>
    </article>`;
}

// ─── HomeView ─────────────────────────────────────────────────────────────────
export function renderHome() {
  const featured = ProductService.getFeatured();
  const categories = ProductService.getCategories();

  el('app').innerHTML = `
    <section class="hero">
      <div class="hero__content">
        <div class="hero__badge">⚡ Ofertas até 40% OFF</div>
        <h1 class="hero__title">A melhor tech<br><em>na sua mão</em></h1>
        <p class="hero__sub">Notebooks, smartphones, periféricos e muito mais com entrega rápida.</p>
        <button class="btn btn--primary btn--lg" onclick="Router.navigate('produtos')">Ver todos os produtos</button>
      </div>
      <div class="hero__visual">🖥️</div>
    </section>

    <section class="section">
      <div class="section__header">
        <h2 class="section__title">Categorias</h2>
      </div>
      <div class="categories-grid">
        ${categories.map(c => `
          <button class="category-chip" onclick="Router.navigate('produtos','${c}')">
            ${c}
          </button>`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section__header">
        <h2 class="section__title">Em destaque</h2>
        <a class="section__link" href="#" onclick="Router.navigate('produtos'); return false;">Ver tudo →</a>
      </div>
      <div class="products-grid">
        ${featured.map(renderProductCard).join('')}
      </div>
    </section>`;

  bindCartButtons();
}

// ─── ProductListView ──────────────────────────────────────────────────────────
export function renderProductList(category = '') {
  const categories = ProductService.getCategories();
  let products = category ? ProductService.getByCategory(category) : ProductService.getAll();

  el('app').innerHTML = `
    <div class="page-header">
      <h1 class="page-title">${category ? category : 'Todos os Produtos'}</h1>
      <span class="page-count">${products.length} produto${products.length !== 1 ? 's' : ''}</span>
    </div>

    <div class="catalog-layout">
      <aside class="sidebar">
        <h3 class="sidebar__title">Categorias</h3>
        <ul class="sidebar__list">
          <li><button class="sidebar__item ${!category ? 'active' : ''}" onclick="Router.navigate('produtos')">Todos</button></li>
          ${categories.map(c => `
            <li><button class="sidebar__item ${c === category ? 'active' : ''}" onclick="Router.navigate('produtos','${c}')">${c}</button></li>
          `).join('')}
        </ul>
      </aside>

      <main>
        <div class="toolbar">
          <input class="search-input" type="search" placeholder="Buscar produto…" id="searchInput" value="">
        </div>
        <div class="products-grid" id="productGrid">
          ${products.map(renderProductCard).join('')}
        </div>
      </main>
    </div>`;

  bindCartButtons();

  el('searchInput').addEventListener('input', e => {
    const q = e.target.value.trim();
    const results = q ? ProductService.search(q) : (category ? ProductService.getByCategory(category) : ProductService.getAll());
    el('productGrid').innerHTML = results.length
      ? results.map(renderProductCard).join('')
      : '<p class="empty-state">Nenhum produto encontrado.</p>';
    bindCartButtons();
  });
}

// ─── ProductDetailView ────────────────────────────────────────────────────────
export function renderProductDetail(id) {
  const p = ProductService.getById(id);
  if (!p) { el('app').innerHTML = '<p class="empty-state">Produto não encontrado.</p>'; return; }

  el('app').innerHTML = `
    <button class="btn-back" onclick="Router.navigate('produtos')">← Voltar</button>
    <div class="product-detail">
      <div class="product-detail__image">${p.image}</div>
      <div class="product-detail__info">
        <span class="product-card__category">${p.category}</span>
        <h1 class="product-detail__name">${p.name}</h1>
        <div class="product-card__rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="reviews">${p.rating} · ${p.reviews} avaliações</span>
        </div>
        <p class="product-detail__desc">${p.description}</p>
        <div class="product-detail__price">${p.formattedPrice}</div>
        <div class="product-detail__stock ${p.inStock ? '' : 'out'}">
          ${p.inStock ? `✅ Em estoque (${p.stock} un.)` : '❌ Esgotado'}
        </div>
        <div class="product-detail__actions">
          <div class="qty-control">
            <button class="qty-btn" id="qtyDown">−</button>
            <span class="qty-value" id="qtyValue">1</span>
            <button class="qty-btn" id="qtyUp">+</button>
          </div>
          <button class="btn btn--primary btn--lg" id="addToCartBtn" ${p.inStock ? '' : 'disabled'}>
            🛒 Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>`;

  let qty = 1;
  el('qtyUp').onclick = () => { if (qty < p.stock) { qty++; el('qtyValue').textContent = qty; } };
  el('qtyDown').onclick = () => { if (qty > 1) { qty--; el('qtyValue').textContent = qty; } };
  el('addToCartBtn').onclick = () => {
    CartService.addItem(p, qty);
    updateCartBadge();
    toast(`${p.name} adicionado ao carrinho!`);
  };
}

// ─── CartView ─────────────────────────────────────────────────────────────────
export function renderCart() {
  const items = CartService.getCart();
  const total = CartService.getTotal();

  el('app').innerHTML = `
    <h1 class="page-title">Carrinho</h1>
    ${!items.length ? `
      <div class="empty-cart">
        <div class="empty-cart__icon">🛒</div>
        <p>Seu carrinho está vazio.</p>
        <button class="btn btn--primary" onclick="Router.navigate('produtos')">Explorar produtos</button>
      </div>` : `
      <div class="cart-layout">
        <div class="cart-items">
          ${items.map(i => `
            <div class="cart-item" data-id="${i.productId}">
              <div class="cart-item__image">${i.image}</div>
              <div class="cart-item__info">
                <h3 class="cart-item__name">${i.name}</h3>
                <span class="cart-item__unit">${i.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} un.</span>
              </div>
              <div class="qty-control">
                <button class="qty-btn" onclick="CartView.changeQty(${i.productId}, ${i.quantity - 1})">−</button>
                <span class="qty-value">${i.quantity}</span>
                <button class="qty-btn" onclick="CartView.changeQty(${i.productId}, ${i.quantity + 1})">+</button>
              </div>
              <div class="cart-item__subtotal">${i.formattedSubtotal}</div>
              <button class="cart-item__remove" onclick="CartView.removeItem(${i.productId})">✕</button>
            </div>`).join('')}
        </div>
        <aside class="cart-summary">
          <h3>Resumo do pedido</h3>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
          </div>
          <div class="summary-row">
            <span>Frete</span>
            <span class="free">Grátis</span>
          </div>
          <div class="summary-row summary-row--total">
            <span>Total</span>
            <span>${total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
          </div>
          <button class="btn btn--primary btn--lg btn--full" onclick="CartView.checkout()">
            Finalizar Compra
          </button>
        </aside>
      </div>`}`;
}

export const CartView = {
  changeQty(productId, qty) {
    CartService.updateQuantity(productId, qty);
    updateCartBadge();
    renderCart();
  },
  removeItem(productId) {
    CartService.removeItem(productId);
    updateCartBadge();
    renderCart();
  },
  checkout() {
    const user = UserService.getCurrent();
    if (!user) { toast('Faça login para continuar.', 'error'); Router.navigate('login'); return; }
    try {
      const order = OrderService.checkout(user.id);
      updateCartBadge();
      toast(`Pedido #${order.id} realizado com sucesso! 🎉`);
      Router.navigate('pedidos');
    } catch (e) { toast(e.message, 'error'); }
  },
};

// ─── OrdersView ───────────────────────────────────────────────────────────────
export function renderOrders() {
  const user = UserService.getCurrent();
  if (!user) { Router.navigate('login'); return; }
  const orders = OrderService.getMyOrders(user.id);

  el('app').innerHTML = `
    <h1 class="page-title">Meus Pedidos</h1>
    ${!orders.length ? '<p class="empty-state">Você ainda não fez nenhum pedido.</p>' :
      orders.slice().reverse().map(o => `
        <div class="order-card">
          <div class="order-card__header">
            <span class="order-id">Pedido #${o.id}</span>
            <span class="order-status order-status--${o.status}">${o.statusLabel}</span>
            <span class="order-date">${new Date(o.createdAt).toLocaleDateString('pt-BR')}</span>
          </div>
          <div class="order-items">
            ${o.items.map(i => `<span class="order-item-chip">${i.image} ${i.name} ×${i.quantity}</span>`).join('')}
          </div>
          <div class="order-total">Total: <strong>${o.formattedTotal}</strong></div>
        </div>`).join('')}`;
}

// ─── Auth Views ───────────────────────────────────────────────────────────────
export function renderLogin() {
  el('app').innerHTML = `
    <div class="auth-container">
      <div class="auth-card">
        <h1 class="auth-title">Entrar</h1>
        <div class="form-group">
          <label class="form-label">E-mail</label>
          <input class="form-input" type="email" id="loginEmail" placeholder="seu@email.com">
        </div>
        <div class="form-group">
          <label class="form-label">Senha</label>
          <input class="form-input" type="password" id="loginPass" placeholder="••••••••">
        </div>
        <div id="authError" class="auth-error" style="display:none"></div>
        <button class="btn btn--primary btn--lg btn--full" id="loginBtn">Entrar</button>
        <p class="auth-switch">Não tem conta? <a href="#" onclick="Router.navigate('registro'); return false;">Criar conta</a></p>
      </div>
    </div>`;

  el('loginBtn').onclick = () => {
    const email = el('loginEmail').value.trim();
    const password = el('loginPass').value;
    try {
      UserService.login({ email, password });
      updateNavUser();
      toast('Bem-vindo de volta! 👋');
      Router.navigate('home');
    } catch (e) {
      const err = el('authError');
      err.textContent = e.message;
      err.style.display = 'block';
    }
  };
}

export function renderRegister() {
  el('app').innerHTML = `
    <div class="auth-container">
      <div class="auth-card">
        <h1 class="auth-title">Criar conta</h1>
        <div class="form-group">
          <label class="form-label">Nome</label>
          <input class="form-input" type="text" id="regName" placeholder="Seu nome">
        </div>
        <div class="form-group">
          <label class="form-label">E-mail</label>
          <input class="form-input" type="email" id="regEmail" placeholder="seu@email.com">
        </div>
        <div class="form-group">
          <label class="form-label">Senha</label>
          <input class="form-input" type="password" id="regPass" placeholder="Mínimo 6 caracteres">
        </div>
        <div id="authError" class="auth-error" style="display:none"></div>
        <button class="btn btn--primary btn--lg btn--full" id="regBtn">Criar conta</button>
        <p class="auth-switch">Já tem conta? <a href="#" onclick="Router.navigate('login'); return false;">Entrar</a></p>
      </div>
    </div>`;

  el('regBtn').onclick = () => {
    const name = el('regName').value.trim();
    const email = el('regEmail').value.trim();
    const password = el('regPass').value;
    try {
      UserService.register({ name, email, password });
      updateNavUser();
      toast('Conta criada com sucesso! 🎉');
      Router.navigate('home');
    } catch (e) {
      const err = el('authError');
      err.textContent = e.message;
      err.style.display = 'block';
    }
  };
}

// ─── Nav helpers ──────────────────────────────────────────────────────────────
export function updateNavUser() {
  const user = UserService.getCurrent();
  const navUser = document.querySelector('.nav-user');
  if (!navUser) return;
  if (user) {
    navUser.innerHTML = `
      <span class="nav-user__name">Olá, ${user.name.split(' ')[0]}</span>
      <button class="btn btn--ghost btn--sm" onclick="AuthController.logout()">Sair</button>`;
  } else {
    navUser.innerHTML = `<button class="btn btn--ghost btn--sm" onclick="Router.navigate('login')">Entrar</button>`;
  }
}

// ─── AdminProductsView ────────────────────────────────────────────────────────
export function renderAdminProducts() {
  const products = ProductService.getAll();

  el('app').innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Admin — Produtos</h1>
    </div>

    <div class="admin-layout">

      <form class="admin-form" id="productForm">
        <h3 class="admin-form__title" id="formTitle">Novo Produto</h3>
        <input type="hidden" id="editingId">

        <div class="form-group">
          <label class="form-label">Nome</label>
          <input class="form-input" type="text" id="fieldName" placeholder="Ex: Notebook Pro X">
        </div>
        <div class="form-group">
          <label class="form-label">Categoria</label>
          <input class="form-input" type="text" id="fieldCategory" placeholder="Ex: notebooks">
        </div>
        <div class="form-group">
          <label class="form-label">Preço</label>
          <input class="form-input" type="number" id="fieldPrice" placeholder="Ex: 4599.90" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label">Estoque</label>
          <input class="form-input" type="number" id="fieldStock" placeholder="Ex: 10">
        </div>
        <div class="form-group">
          <label class="form-label">Imagem (emoji)</label>
          <input class="form-input" type="text" id="fieldImage" placeholder="Ex: 💻">
        </div>
        <div class="form-group">
          <label class="form-label">Descrição</label>
          <input class="form-input" type="text" id="fieldDescription" placeholder="Breve descrição do produto">
        </div>

        <div id="adminError" class="auth-error" style="display:none"></div>

        <div class="admin-form__actions">
          <button type="button" class="btn btn--primary btn--full" id="submitBtn">Criar Produto</button>
          <button type="button" class="btn btn--ghost btn--full" id="cancelBtn" style="display:none">Cancelar</button>
        </div>
      </form>

      <div class="admin-list">
        ${products.length === 0 ? '<p class="empty-state">Nenhum produto cadastrado.</p>' :
          products.map(p => `
            <div class="admin-item" data-id="${p.id}">
              <span class="admin-item__image">${p.image}</span>
              <div class="admin-item__info">
                <strong>${p.name}</strong>
                <span>${p.category} · ${p.formattedPrice} · ${p.stock} un.</span>
              </div>
              <div class="admin-item__actions">
                <button class="btn btn--ghost btn--sm btn-edit" data-id="${p.id}">Editar</button>
                <button class="btn btn--sm btn-delete" data-id="${p.id}">Remover</button>
              </div>
            </div>`).join('')}
      </div>

    </div>`;

  bindAdminEvents();
}

function bindAdminEvents() {
  el('submitBtn').onclick = () => {
    const editingId = el('editingId').value;
    const data = {
      name:        el('fieldName').value.trim(),
      category:    el('fieldCategory').value.trim(),
      price:       el('fieldPrice').value,
      stock:       el('fieldStock').value,
      image:       el('fieldImage').value.trim(),
      description: el('fieldDescription').value.trim(),
    };

    try {
      if (editingId) {
        ProductService.update(editingId, data);
        toast('Produto atualizado!');
      } else {
        ProductService.create(data);
        toast('Produto criado! 🎉');
      }
      renderAdminProducts();
    } catch (e) {
      const err = el('adminError');
      err.textContent = e.message;
      err.style.display = 'block';
    }
  };

  el('cancelBtn').onclick = () => renderAdminProducts();

  document.querySelectorAll('.btn-edit').forEach(btn => {
    btn.onclick = () => {
      const product = ProductService.getById(Number(btn.dataset.id));
      if (!product) return;

      el('editingId').value        = product.id;
      el('fieldName').value        = product.name;
      el('fieldCategory').value    = product.category;
      el('fieldPrice').value       = product.price;
      el('fieldStock').value       = product.stock;
      el('fieldImage').value       = product.image;
      el('fieldDescription').value = product.description;
      el('formTitle').textContent  = 'Editar Produto';
      el('submitBtn').textContent  = 'Salvar alterações';
      el('cancelBtn').style.display = 'block';
      el('adminError').style.display = 'none';

      el('productForm').scrollIntoView({ behavior: 'smooth' });
    };
  });

  document.querySelectorAll('.btn-delete').forEach(btn => {
    btn.onclick = () => {
      if (!confirm('Remover este produto?')) return;
      ProductService.delete(Number(btn.dataset.id));
      toast('Produto removido.', 'error');
      renderAdminProducts();
    };
  });
}

// ─── Bind cart buttons ────────────────────────────────────────────────────────
function bindCartButtons() {
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = Number(btn.dataset.id);
      const product = ProductService.getById(id);
      CartService.addItem(product);
      updateCartBadge();
      toast(`${product.name} adicionado! 🛒`);
    });
  });

  document.querySelectorAll('.product-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', e => {
      if (e.target.closest('.btn-add-cart')) return;
      Router.navigate('produto', card.dataset.id);
    });
  });
}
