const Database = (() => {
  const STORAGE_KEY = 'ecommerce_db';

  const defaultData = {
    products: [
      { id: 1, name: 'Notebook Pro X', category: 'notebooks', price: 4599.90, stock: 15, image: '💻', description: 'Intel i7, 16GB RAM, SSD 512GB, tela 15.6" Full HD.', rating: 4.8, reviews: 312 },
      { id: 2, name: 'Smartphone Ultra 5G', category: 'smartphones', price: 3299.90, stock: 30, image: '📱', description: 'Câmera 108MP, bateria 5000mAh, tela AMOLED 6.7".', rating: 4.6, reviews: 548 },
      { id: 3, name: 'Headphone ANC Pro', category: 'audio', price: 899.90, stock: 50, image: '🎧', description: 'Cancelamento de ruído ativo, 30h de bateria, Hi-Res Audio.', rating: 4.9, reviews: 201 },
      { id: 4, name: 'Monitor 4K 27"', category: 'monitores', price: 2199.90, stock: 8, image: '🖥️', description: 'Resolução 4K UHD, 144Hz, IPS, HDR600, USB-C.', rating: 4.7, reviews: 134 },
      { id: 5, name: 'Teclado Mecânico RGB', category: 'perifericos', price: 449.90, stock: 25, image: '⌨️', description: 'Switches Cherry MX Red, RGB individual, TKL compacto.', rating: 4.5, reviews: 89 },
      { id: 6, name: 'Mouse Gamer 25K DPI', category: 'perifericos', price: 349.90, stock: 40, image: '🖱️', description: 'Sensor óptico 25600 DPI, 8 botões programáveis, RGB.', rating: 4.4, reviews: 176 },
      { id: 7, name: 'SSD NVMe 1TB', category: 'armazenamento', price: 599.90, stock: 60, image: '💾', description: 'Leitura 7000MB/s, gravação 6500MB/s, PCIe 4.0.', rating: 4.8, reviews: 423 },
      { id: 8, name: 'Webcam 4K Stream', category: 'perifericos', price: 699.90, stock: 20, image: '📷', description: '4K 30fps, microfone duplo, autofoco IA, USB-C.', rating: 4.3, reviews: 67 },
      { id: 9, name: 'Cadeira Gamer Ergo', category: 'moveis', price: 1899.90, stock: 5, image: '🪑', description: 'Suporte lombar ajustável, braços 4D, couro PU premium.', rating: 4.6, reviews: 95 },
      { id: 10, name: 'Hub USB-C 10 em 1', category: 'acessorios', price: 249.90, stock: 35, image: '🔌', description: 'HDMI 4K, SD card, Ethernet, 3x USB 3.0, Power Delivery 100W.', rating: 4.5, reviews: 214 },
      { id: 11, name: 'Tablet Pro 12"', category: 'tablets', price: 3799.90, stock: 12, image: '📲', description: 'Display Liquid Retina, chip M2, Apple Pencil compatível.', rating: 4.9, reviews: 388 },
      { id: 12, name: 'Fone TWS Elite', category: 'audio', price: 599.90, stock: 45, image: '🎵', description: 'ANC adaptativo, 36h total, resistente à água IPX5.', rating: 4.7, reviews: 156 },
    ],
    users: [],
    orders: [],
    cart: [],
    currentUser: null,
  };

  let _cache = null;

  function _load() {
    if (_cache) return _cache;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      _cache = raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(defaultData));
    } catch {
      _cache = JSON.parse(JSON.stringify(defaultData));
    }
    return _cache;
  }

  function _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(_cache));
    } catch (e) {
      console.warn('localStorage indisponível, dados apenas em memória.', e);
    }
  }

  function getCollection(name) {
    return _load()[name];
  }

  function setCollection(name, data) {
    _load()[name] = data;
    _save();
  }

  function reset() {
    _cache = JSON.parse(JSON.stringify(defaultData));
    _save();
  }

  return { getCollection, setCollection, reset };
})();

export default Database;
