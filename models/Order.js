export class Order {
  constructor({ id, userId, items, total, status = 'pending', createdAt = new Date().toISOString() }) {
    this.id = id;
    this.userId = userId;
    this.items = items;
    this.total = total;
    this.status = status;
    this.createdAt = createdAt;
  }
  get formattedTotal() {
    return this.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
  get statusLabel() {
    const labels = { pending: 'Aguardando', processing: 'Processando', shipped: 'Enviado', delivered: 'Entregue' };
    return labels[this.status] || this.status;
  }
}
