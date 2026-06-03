// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle?.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});
nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.classList.remove('active');
    nav?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Reveal on scroll
document.querySelectorAll('.reveal').forEach((el) => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );
  observer.observe(el);
});

// Cardápio
const cardapio = {
  sorvetes: [
    { nome: 'Ninho com Nutella', desc: 'Clássico da casa — cremoso e irresistível', preco: 'R$ 14', tags: ['new'] },
    { nome: 'Pistache', desc: 'Pistache italiano triturado', preco: 'R$ 16' },
    { nome: 'Chocolate belga', desc: 'Cacau 70% — intenso e suave', preco: 'R$ 14' },
    { nome: 'Morango do bosque', desc: 'Fruta fresca da estação', preco: 'R$ 13' },
    { nome: 'Coco vegano', desc: 'Base de leite de coco', preco: 'R$ 15', tags: ['veg'] },
    { nome: 'Doce de leite', desc: 'Receita argentina autêntica', preco: 'R$ 13' },
    { nome: 'Flocos', desc: 'Com cobertura de chocolate', preco: 'R$ 12' },
    { nome: 'Limão siciliano', desc: 'Refrescante e azedinho', preco: 'R$ 12' },
    { nome: 'Brownie', desc: 'Pedacinhos de brownie na massa', preco: 'R$ 15' },
    { nome: 'Cupuaçu', desc: 'Fruta amazônica — exclusivo', preco: 'R$ 14' },
  ],
  acai: [
    { nome: 'Açaí tradicional 300ml', desc: 'Com banana e granola', preco: 'R$ 18' },
    { nome: 'Açaí tradicional 500ml', desc: 'Com banana e granola', preco: 'R$ 24' },
    { nome: 'Açaí turbo 500ml', desc: 'Morango, leite ninho, paçoca e mel', preco: 'R$ 32' },
    { nome: 'Açaí zero 400ml', desc: 'Sem xarope — apenas polpa pura', preco: 'R$ 22', tags: ['veg'] },
    { nome: 'Açaí na tigela', desc: '700ml para compartilhar', preco: 'R$ 38' },
  ],
  milkshakes: [
    { nome: 'Milk-shake ovomaltine', desc: '400ml — o mais pedido', preco: 'R$ 22' },
    { nome: 'Milk-shake morango', desc: 'Com calda artesanal', preco: 'R$ 20' },
    { nome: 'Milk-shake chocolate', desc: 'Chocolate belga + chantilly', preco: 'R$ 20' },
    { nome: 'Milk-shake paçoca', desc: 'Cremoso com farofa de paçoca', preco: 'R$ 21' },
    { nome: 'Milk-shake red velvet', desc: 'Edição limitada', preco: 'R$ 24', tags: ['new'] },
  ],
  picole: [
    { nome: 'Picolé de frutas', desc: 'Morango, limão, manga ou coco', preco: 'R$ 8' },
    { nome: 'Picolé de brigadeiro', desc: 'Chocolate meio amargo', preco: 'R$ 9' },
    { nome: 'Picolé de leite condensado', desc: 'Cremoso', preco: 'R$ 8' },
    { nome: 'Picolé de açaí', desc: '100% fruta', preco: 'R$ 9', tags: ['veg'] },
    { nome: 'Caixa 6 picolés', desc: 'Escolha os sabores', preco: 'R$ 45' },
  ],
  tortas: [
    { nome: 'Torta de sorvete 1kg', desc: 'Até 2 sabores — 10 fatias', preco: 'R$ 89' },
    { nome: 'Torta de sorvete 2kg', desc: 'Até 3 sabores — festa', preco: 'R$ 159' },
    { nome: 'Bombom gelado (un)', desc: 'Casquinha de chocolate recheada', preco: 'R$ 12' },
    { nome: 'Pavê de sorvete', desc: 'Fatia generosa', preco: 'R$ 16' },
    { nome: 'Sundae especial', desc: '3 bolas + calda + chantilly + topping', preco: 'R$ 28' },
  ],
  combos: [
    { nome: 'Combo casal', desc: '2 copos médios + 1 topping', preco: 'R$ 45' },
    { nome: 'Combo família', desc: 'Pote 1kg + 4 casquinhas', preco: 'R$ 72' },
    { nome: 'Combo kids', desc: '1 bola + picolé + suquinho', preco: 'R$ 22' },
    { nome: 'Combo delivery', desc: 'Pote 500ml + milk-shake 300ml', preco: 'R$ 49' },
    { nome: 'Festa 20 pessoas', desc: 'Orçamento — carrinho + picolés', preco: 'sob consulta' },
  ],
};

const cardapioList = document.getElementById('cardapioList');
const cardapioTabs = document.querySelectorAll('.cardapio-tab');

function renderCardapio(category) {
  const items = cardapio[category] || [];
  const tagLabels = { veg: 'Vegano', new: 'Novo' };
  const tagClasses = { veg: 'menu-item__tag--veg', new: 'menu-item__tag--new' };

  cardapioList.innerHTML = items
    .map((item) => {
      const tags = (item.tags || [])
        .map(
          (t) =>
            `<span class="menu-item__tag ${tagClasses[t] || ''}">${tagLabels[t] || t}</span>`
        )
        .join('');
      return `
        <article class="menu-item">
          <div class="menu-item__header">
            <h4>${item.nome}</h4>
            ${tags}
          </div>
          <p>${item.desc}</p>
          <span class="menu-item__price">${item.preco}</span>
        </article>
      `;
    })
    .join('');
}

cardapioTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    cardapioTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderCardapio(tab.dataset.cat);
  });
});
renderCardapio('sorvetes');

// Pedido form
const pedidoForm = document.getElementById('pedidoForm');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}

pedidoForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('🍦 Pedido enviado! Vamos confirmar no WhatsApp em instantes.');
  pedidoForm.reset();
});

// Phone mask
const pedTel = document.getElementById('pedTel');
pedTel?.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
  else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  e.target.value = v;
});
