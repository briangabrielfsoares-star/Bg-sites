const WHATSAPP_NUMBER = '5531972354299';
const BRAND_NAME = 'BG Sites';

const siteTypes = [
  { id: 'landing', name: 'Landing page', price: 399.90, desc: 'Uma página direta para vender, captar contatos ou apresentar oferta.' },
  { id: 'institucional', name: 'Site institucional', price: 500, desc: 'Empresa completa com páginas, serviços, sobre e contato.' },
  { id: 'loja', name: 'Loja virtual', price: 380, desc: 'Produtos, catálogo, carrinho e pedido pelo WhatsApp ou checkout.' },
  { id: 'delivery', name: 'Cardápio / Delivery', price: 400, desc: 'Cardápio bonito, pedido rápido, combos e WhatsApp.' },
  { id: 'portfolio', name: 'Portfólio profissional', price: 600, desc: 'Ideal para profissional, criador, designer, fotógrafo e autônomo.' },
  { id: 'agenda', name: 'Agenda / Serviços', price: 350, desc: 'Para consulta, estética, personal, aula, horário e atendimento.' },
  { id: 'curso', name: 'Curso / Mentoria', price: 450, desc: 'Página para vender aulas, curso, mentoria ou comunidade.' },
  { id: 'sistema', name: 'Sistema com painel', price: 400, desc: 'Projeto com painel admin, área interna ou funções avançadas.' }
];

const styles = [
  { id: 'clean', name: 'Clean', theme: 'theme-clean' },
  { id: 'moderno', name: 'Moderno', theme: 'theme-tech' },
  { id: 'dark', name: 'Dark simples', theme: 'theme-dark' },
  { id: 'colorido', name: 'Colorido', theme: 'theme-colorido' },
  { id: 'natural', name: 'Natural', theme: 'theme-natural' },
  { id: 'pop', name: 'Chamativo leve', theme: 'theme-pop' },
  { id: 'profissional', name: 'Profissional', theme: 'theme-clean' },
  { id: 'tech', name: 'Tecnológico', theme: 'theme-tech' }
];

const covers = [
  { id: 'simples', name: 'Capa simples', price: 0, text: 'direta e bonita' },
  { id: 'oferta', name: 'Capa com oferta', price: 50, text: 'com chamada forte de venda' },
  { id: 'catalogo', name: 'Capa com produtos', price: 80, text: 'mostrando produtos logo de cara' },
  { id: 'agenda', name: 'Capa com agenda', price: 80, text: 'focada em marcar horário' },
  { id: 'video', name: 'Capa com vídeo', price: 120, text: 'com espaço para vídeo/apresentação' },
  { id: 'premium', name: 'Capa premium leve', price: 90, text: 'mais refinada, sem exagero' }
];

const filters = ['Todos', 'Saúde', 'Lojas', 'Comida', 'Serviços', 'Profissional', 'Fitness', 'Eventos', 'Automação'];

const templates = [
  { id: 'nutri', name: 'Nutricionista', tag: 'Saúde', type: 'agenda', icon: '🥗', desc: 'Consulta, planos, resultados e agendamento.', bg: '#f0fdf4', ink: '#14532d', accent: '#16a34a', style: 'natural' },
  { id: 'personal', name: 'Personal trainer', tag: 'Fitness', type: 'agenda', icon: '🏋️', desc: 'Planos, treinos, evolução e chamada rápida.', bg: '#ecfeff', ink: '#164e63', accent: '#0891b2', style: 'moderno' },
  { id: 'academia', name: 'Academia', tag: 'Fitness', type: 'institucional', icon: '💪', desc: 'Planos, estrutura, horários e matrícula.', bg: '#fef3c7', ink: '#422006', accent: '#f59e0b', style: 'colorido' },
  { id: 'estetica', name: 'Estética premium leve', tag: 'Saúde', type: 'agenda', icon: '✨', desc: 'Serviços, resultados, depoimentos e WhatsApp.', bg: '#fdf2f8', ink: '#831843', accent: '#db2777', style: 'pop' },
  { id: 'clinica', name: 'Clínica', tag: 'Saúde', type: 'institucional', icon: '🩺', desc: 'Especialidades, equipe, localização e contato.', bg: '#eff6ff', ink: '#1e3a8a', accent: '#2563eb', style: 'clean' },
  { id: 'dentista', name: 'Dentista', tag: 'Saúde', type: 'agenda', icon: '🦷', desc: 'Procedimentos, confiança e agendamento.', bg: '#f8fafc', ink: '#0f172a', accent: '#06b6d4', style: 'clean' },
  { id: 'psicologo', name: 'Psicólogo', tag: 'Saúde', type: 'agenda', icon: '🌿', desc: 'Atendimento acolhedor, abordagem e agenda.', bg: '#f7fee7', ink: '#365314', accent: '#65a30d', style: 'natural' },
  { id: 'loja-roupas', name: 'Loja de roupas', tag: 'Lojas', type: 'loja', icon: '👕', desc: 'Catálogo bonito, coleção, medidas e pedidos.', bg: '#fff7ed', ink: '#7c2d12', accent: '#f97316', style: 'colorido' },
  { id: 'loja-calcas', name: 'Loja de calças', tag: 'Lojas', type: 'loja', icon: '👖', desc: 'Vitrine por modelo, tamanho, cor e WhatsApp.', bg: '#eff6ff', ink: '#1d4ed8', accent: '#3b82f6', style: 'moderno' },
  { id: 'calcados', name: 'Loja de calçados', tag: 'Lojas', type: 'loja', icon: '👟', desc: 'Tênis, sapatos, numeração e compra rápida.', bg: '#f8fafc', ink: '#111827', accent: '#111827', style: 'clean' },
  { id: 'acessorios', name: 'Acessórios', tag: 'Lojas', type: 'loja', icon: '👜', desc: 'Produtos destacados, combos e promoções.', bg: '#faf5ff', ink: '#581c87', accent: '#9333ea', style: 'pop' },
  { id: 'joias', name: 'Semijoias', tag: 'Lojas', type: 'loja', icon: '💍', desc: 'Coleções, detalhes, fotos e pedido no WhatsApp.', bg: '#fffbeb', ink: '#713f12', accent: '#d97706', style: 'clean' },
  { id: 'reliquias', name: 'Relíquias / camisas', tag: 'Lojas', type: 'loja', icon: '⚽', desc: 'Peças raras, estado, tamanho e catálogo.', bg: '#f1f5f9', ink: '#0f172a', accent: '#22c55e', style: 'dark' },
  { id: 'eletronicos', name: 'Eletrônicos', tag: 'Lojas', type: 'loja', icon: '📱', desc: 'Produtos, specs, estoque e garantia.', bg: '#ecfeff', ink: '#155e75', accent: '#0891b2', style: 'tech' },
  { id: 'restaurante', name: 'Restaurante', tag: 'Comida', type: 'delivery', icon: '🍽️', desc: 'Menu, reservas, delivery e localização.', bg: '#fff7ed', ink: '#7c2d12', accent: '#ea580c', style: 'colorido' },
  { id: 'hamburgueria', name: 'Hamburgueria', tag: 'Comida', type: 'delivery', icon: '🍔', desc: 'Combos, pedidos, fotos e promoções.', bg: '#fef3c7', ink: '#78350f', accent: '#f59e0b', style: 'colorido' },
  { id: 'pizzaria', name: 'Pizzaria', tag: 'Comida', type: 'delivery', icon: '🍕', desc: 'Sabores, bordas, combos e entrega.', bg: '#fef2f2', ink: '#7f1d1d', accent: '#dc2626', style: 'colorido' },
  { id: 'acai', name: 'Açaí / sorveteria', tag: 'Comida', type: 'delivery', icon: '🍧', desc: 'Tamanhos, adicionais, combos e retirada.', bg: '#faf5ff', ink: '#581c87', accent: '#7e22ce', style: 'pop' },
  { id: 'barbearia', name: 'Barbearia', tag: 'Serviços', type: 'agenda', icon: '💈', desc: 'Serviços, horários, barbeiros e agenda.', bg: '#f8fafc', ink: '#111827', accent: '#ef4444', style: 'dark' },
  { id: 'salao', name: 'Salão de beleza', tag: 'Serviços', type: 'agenda', icon: '💇', desc: 'Procedimentos, fotos, pacotes e horário.', bg: '#fdf2f8', ink: '#831843', accent: '#ec4899', style: 'pop' },
  { id: 'mecanica', name: 'Oficina mecânica', tag: 'Serviços', type: 'institucional', icon: '🔧', desc: 'Serviços, localização, orçamento e confiança.', bg: '#f1f5f9', ink: '#0f172a', accent: '#f97316', style: 'profissional' },
  { id: 'lavajato', name: 'Lava-jato', tag: 'Serviços', type: 'landing', icon: '🚗', desc: 'Pacotes, antes/depois e WhatsApp.', bg: '#ecfeff', ink: '#164e63', accent: '#06b6d4', style: 'moderno' },
  { id: 'petshop', name: 'Pet shop', tag: 'Serviços', type: 'loja', icon: '🐶', desc: 'Produtos, banho/tosa, agenda e ofertas.', bg: '#f0fdf4', ink: '#14532d', accent: '#22c55e', style: 'natural' },
  { id: 'advocacia', name: 'Advogado', tag: 'Profissional', type: 'institucional', icon: '⚖️', desc: 'Áreas de atuação, credibilidade e contato.', bg: '#f8fafc', ink: '#111827', accent: '#475569', style: 'profissional' },
  { id: 'imobiliaria', name: 'Imobiliária', tag: 'Profissional', type: 'loja', icon: '🏠', desc: 'Imóveis, filtros, contato e captação.', bg: '#eff6ff', ink: '#1e3a8a', accent: '#2563eb', style: 'profissional' },
  { id: 'corretor', name: 'Corretor', tag: 'Profissional', type: 'landing', icon: '🔑', desc: 'Imóveis destaque, prova social e WhatsApp.', bg: '#f8fafc', ink: '#0f172a', accent: '#0ea5e9', style: 'clean' },
  { id: 'fotografo', name: 'Fotógrafo', tag: 'Profissional', type: 'portfolio', icon: '📷', desc: 'Portfólio, pacotes e contato visual.', bg: '#f5f5f4', ink: '#292524', accent: '#78716c', style: 'clean' },
  { id: 'designer', name: 'Designer / freelancer', tag: 'Profissional', type: 'portfolio', icon: '🎨', desc: 'Projetos, serviços e proposta de valor.', bg: '#f5f3ff', ink: '#4c1d95', accent: '#7c3aed', style: 'pop' },
  { id: 'influencer', name: 'Influencer / creator', tag: 'Profissional', type: 'portfolio', icon: '🎥', desc: 'Mídia kit, redes, parcerias e portfólio.', bg: '#fff1f2', ink: '#881337', accent: '#e11d48', style: 'pop' },
  { id: 'curso', name: 'Curso online', tag: 'Automação', type: 'curso', icon: '🎓', desc: 'Oferta, módulos, bônus e inscrição.', bg: '#eef2ff', ink: '#312e81', accent: '#4f46e5', style: 'tech' },
  { id: 'mentoria', name: 'Mentoria', tag: 'Automação', type: 'landing', icon: '🚀', desc: 'Promessa, benefícios, formulário e checkout.', bg: '#f8fafc', ink: '#111827', accent: '#4b7bec', style: 'tech' },
  { id: 'igreja', name: 'Igreja', tag: 'Eventos', type: 'institucional', icon: '⛪', desc: 'Eventos, cultos, endereço e doações.', bg: '#fffbeb', ink: '#713f12', accent: '#ca8a04', style: 'natural' },
  { id: 'eventos', name: 'Eventos / festas', tag: 'Eventos', type: 'landing', icon: '🎉', desc: 'Ingressos, data, local e inscrição.', bg: '#fdf2f8', ink: '#831843', accent: '#db2777', style: 'colorido' },
  { id: 'convite', name: 'Convite digital', tag: 'Eventos', type: 'landing', icon: '💌', desc: 'Convite, confirmação, mapa e lista.', bg: '#fff7ed', ink: '#7c2d12', accent: '#fb923c', style: 'clean' },
  { id: 'hotel', name: 'Hotel / pousada', tag: 'Serviços', type: 'institucional', icon: '🏨', desc: 'Quartos, reservas, fotos e localização.', bg: '#eff6ff', ink: '#1d4ed8', accent: '#3b82f6', style: 'clean' },
  { id: 'turismo', name: 'Turismo / viagens', tag: 'Serviços', type: 'landing', icon: '🌎', desc: 'Pacotes, roteiros, depoimentos e contato.', bg: '#ecfeff', ink: '#155e75', accent: '#06b6d4', style: 'moderno' },
  { id: 'escola', name: 'Escola / curso presencial', tag: 'Profissional', type: 'institucional', icon: '📚', desc: 'Turmas, matrícula, estrutura e contato.', bg: '#eef2ff', ink: '#3730a3', accent: '#6366f1', style: 'profissional' },
  { id: 'sistema-pedidos', name: 'Sistema de pedidos', tag: 'Automação', type: 'sistema', icon: '📦', desc: 'Pedidos, painel, status e clientes.', bg: '#f1f5f9', ink: '#0f172a', accent: '#2563eb', style: 'tech' },
  { id: 'saas', name: 'Sistema SaaS', tag: 'Automação', type: 'sistema', icon: '🧩', desc: 'Login, dashboard, planos e assinatura.', bg: '#ecfeff', ink: '#155e75', accent: '#0891b2', style: 'tech' },
  { id: 'marketplace', name: 'Marketplace', tag: 'Automação', type: 'sistema', icon: '🛒', desc: 'Vendedores, produtos, filtros e pedidos.', bg: '#f8fafc', ink: '#111827', accent: '#4b5563', style: 'profissional' }
];

const pages = [
  { id: 'inicio', name: 'Início', price: 0, desc: 'Primeira tela do site' },
  { id: 'sobre', name: 'Sobre', price: 60, desc: 'História e autoridade' },
  { id: 'servicos', name: 'Serviços', price: 80, desc: 'Lista de serviços' },
  { id: 'produtos', name: 'Produtos', price: 100, desc: 'Vitrine ou catálogo' },
  { id: 'precos', name: 'Preços / planos', price: 80, desc: 'Tabela de valores' },
  { id: 'depoimentos', name: 'Depoimentos', price: 70, desc: 'Prova social' },
  { id: 'galeria', name: 'Galeria', price: 90, desc: 'Fotos e resultados' },
  { id: 'faq', name: 'Perguntas frequentes', price: 60, desc: 'Dúvidas comuns' },
  { id: 'blog', name: 'Blog / artigos', price: 180, desc: 'Conteúdo e SEO' },
  { id: 'contato', name: 'Contato', price: 0, desc: 'WhatsApp, mapa e redes' }
];

const extras = [
  { id: 'whatsapp', cat: 'Essenciais', name: 'Integração com WhatsApp', price: 150, desc: 'Botões e mensagem automática' },
  { id: 'formulario', cat: 'Essenciais', name: 'Formulário de contato', price: 120, desc: 'Receber pedidos/orçamentos' },
  { id: 'responsivo', cat: 'Essenciais', name: 'Versão celular caprichada', price: 0, desc: 'Incluído no projeto' },
  { id: 'seo', cat: 'Essenciais', name: 'SEO básico', price: 180, desc: 'Título, descrição e estrutura' },
  { id: 'maps', cat: 'Essenciais', name: 'Mapa/localização', price: 80, desc: 'Google Maps e endereço' },
  { id: 'catalogo', cat: 'Vendas', name: 'Catálogo de produtos', price: 250, desc: 'Vitrine organizada' },
  { id: 'carrinho', cat: 'Vendas', name: 'Carrinho de compras', price: 600, desc: 'Selecionar produtos antes do pedido' },
  { id: 'checkout-whats', cat: 'Vendas', name: 'Pedido pelo WhatsApp', price: 120, desc: 'Resumo automático do pedido' },
  { id: 'pagamento', cat: 'Vendas', name: 'Pagamento Pix/cartão', price: 300, desc: 'Mercado Pago ou link de pagamento' },
  { id: 'frete', cat: 'Vendas', name: 'Cálculo de frete/entrega', price: 250, desc: 'Correios, entrega local ou simulado' },
  { id: 'cupons', cat: 'Vendas', name: 'Cupons de desconto', price: 220, desc: 'Promoções e códigos' },
  { id: 'estoque', cat: 'Vendas', name: 'Controle básico de estoque', price: 350, desc: 'Quantidade e disponibilidade' },
  { id: 'admin', cat: 'Painéis', name: 'Painel administrativo', price: 500, desc: 'Gerenciar produtos, textos ou pedidos' },
  { id: 'cliente', cat: 'Painéis', name: 'Painel do cliente', price: 400, desc: 'Área para acompanhar informações' },
  { id: 'login', cat: 'Painéis', name: 'Login/cadastro', price: 300, desc: 'Contas de usuários' },
  { id: 'pedidos', cat: 'Painéis', name: 'Gestão de pedidos', price: 350, desc: 'Status e histórico' },
  { id: 'relatorios', cat: 'Painéis', name: 'Relatórios simples', price: 300, desc: 'Visitas, vendas e contatos' },
  { id: 'agenda', cat: 'Agenda', name: 'Agendamento online', price: 350, desc: 'Cliente escolhe data e horário' },
  { id: 'calendario', cat: 'Agenda', name: 'Calendário de horários', price: 250, desc: 'Dias disponíveis e bloqueados' },
  { id: 'lembretes', cat: 'Agenda', name: 'Lembretes automáticos', price: 250, desc: 'Avisos por WhatsApp/email' },
  { id: 'blog-extra', cat: 'Conteúdo', name: 'Área de blog', price: 250, desc: 'Publicações e notícias' },
  { id: 'banners', cat: 'Conteúdo', name: 'Banners de promoção', price: 150, desc: 'Campanhas e destaques' },
  { id: 'depoimentos-video', cat: 'Conteúdo', name: 'Depoimentos em vídeo', price: 180, desc: 'Espaço para vídeos de clientes' },
  { id: 'multilingue', cat: 'Conteúdo', name: 'Site em 2 idiomas', price: 400, desc: 'Português + outro idioma' },
  { id: 'analytics', cat: 'Automação', name: 'Google Analytics', price: 180, desc: 'Medir acessos e conversões' },
  { id: 'sheets', cat: 'Automação', name: 'Integração Google Sheets', price: 250, desc: 'Leads caindo em planilha' },
  { id: 'crm', cat: 'Automação', name: 'CRM simples', price: 350, desc: 'Organizar contatos interessados' },
  { id: 'email-auto', cat: 'Automação', name: 'Email automático', price: 220, desc: 'Resposta automática para leads' },
  { id: 'dominio', cat: 'Recorrentes', name: 'Domínio personalizado', price: 70, billing: 'ano', desc: 'Média R$ 60–80/ano' },
  { id: 'hospedagem', cat: 'Recorrentes', name: 'Hospedagem mensal', price: 59, billing: 'mês', desc: 'Média R$ 49–79/mês' },
  { id: 'manutencao', cat: 'Recorrentes', name: 'Manutenção mensal', price: 147, billing: 'mês', desc: 'Média R$ 97–197/mês' }
];

const payments = [
  { id: 'pix', name: 'Pix' },
  { id: 'mercado-pago', name: 'Mercado Pago' },
  { id: 'entrada', name: 'Entrada + restante na entrega' }
];

const headlines = [
  { h: 'Crie o site perfeito para seu negócio em poucos cliques.', p: 'A pessoa entende rápido que pode montar o próprio orçamento sem conversar primeiro.' },
  { h: 'Escolha, veja a prévia e envie tudo pronto pelo WhatsApp.', p: 'Focado em facilidade e ação imediata.' },
  { h: 'Seu site com a sua cara, sem complicação.', p: 'Simples, direto e bom para clientes que não entendem tecnologia.' },
  { h: 'Monte uma ideia de site em 2 minutos.', p: 'Gera curiosidade e faz o visitante testar o configurador.' },
  { h: 'Do modelo ao orçamento, tudo ao vivo.', p: 'Mostra que o diferencial é a experiência interativa.' },
  { h: 'Escolha o estilo. A BG Sites transforma em site.', p: 'Reforça que o cliente não pega o site antes de fechar, só envia o pedido.' }
];

const state = {
  filter: 'Todos',
  templateId: 'nutri',
  siteType: 'agenda',
  style: 'natural',
  cover: 'simples',
  pages: new Set(['inicio', 'servicos', 'depoimentos', 'contato']),
  extras: new Set(['responsivo', 'whatsapp']),
  extrasCat: 'Essenciais',
  payment: 'pix',
  sound: false,
  items: 12
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const formatBRL = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

let audioCtx;
function playSound(kind = 'click') {
  if (!state.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.type = kind === 'success' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(kind === 'success' ? 740 : 520, now);
    osc.frequency.exponentialRampToValueAtTime(kind === 'success' ? 980 : 620, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  } catch (err) {}
}

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function getTemplate() { return templates.find(t => t.id === state.templateId) || templates[0]; }
function getType() { return siteTypes.find(t => t.id === state.siteType) || siteTypes[0]; }
function getStyle() { return styles.find(s => s.id === state.style) || styles[0]; }
function getCover() { return covers.find(c => c.id === state.cover) || covers[0]; }

function selectedList(collection, set) {
  return collection.filter(item => set.has(item.id));
}

function calculatePrice() {
  const type = getType();
  const cover = getCover();
  const selectedPages = selectedList(pages, state.pages);
  const selectedExtras = selectedList(extras, state.extras);

  const recurringMonthly = selectedExtras.filter(e => e.billing === 'mês').reduce((sum, e) => sum + e.price, 0);
  const recurringYearly = selectedExtras.filter(e => e.billing === 'ano').reduce((sum, e) => sum + e.price, 0);
  const oneTimeExtras = selectedExtras.filter(e => !e.billing).reduce((sum, e) => sum + e.price, 0);
  const pagesTotal = selectedPages.reduce((sum, p) => sum + p.price, 0);
  const itemsExtra = state.items > 50 ? 150 : state.items > 20 ? 80 : 0;
  const raw = type.price + cover.price + pagesTotal + oneTimeExtras + itemsExtra;
  const discount = raw >= 800 ? raw * 0.20 : 0;
  const total = raw - discount;

  return { raw, discount, total, recurringMonthly, recurringYearly, pagesTotal, oneTimeExtras, itemsExtra };
}

function renderFilters() {
  const row = $('#filterRow');
  row.innerHTML = filters.map(filter => `
    <button class="filter-chip ${state.filter === filter ? 'active' : ''}" type="button" data-filter="${filter}">${filter}</button>
  `).join('');
  row.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      playSound();
      renderTemplates();
      renderFilters();
    });
  });
}

function templateMarkup(t) {
  return `
    <article class="template-card ${state.templateId === t.id ? 'selected' : ''}" data-id="${t.id}" style="--mini-bg:${t.bg}; --mini-ink:${t.ink}; --mini-accent:${t.accent}">
      <div class="mini-site" aria-hidden="true">
        <div class="mini-top"><span class="mini-logo"></span><span class="mini-nav"><i></i><i></i><i></i></span></div>
        <div class="mini-content">
          <div class="mini-lines"><i></i><i></i><i></i><span class="mini-button"></span></div>
          <div class="mini-art">${t.icon}</div>
        </div>
      </div>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <div class="card-meta"><span>${t.tag}</span><strong>${siteTypes.find(st => st.id === t.type)?.name || 'Site'}</strong></div>
    </article>
  `;
}

function renderTemplates() {
  const grid = $('#templateGrid');
  const filtered = state.filter === 'Todos' ? templates : templates.filter(t => t.tag === state.filter);
  grid.innerHTML = filtered.map(templateMarkup).join('');
  grid.querySelectorAll('.template-card').forEach(card => {
    card.addEventListener('click', () => {
      const chosen = templates.find(t => t.id === card.dataset.id);
      state.templateId = chosen.id;
      state.siteType = chosen.type;
      state.style = chosen.style;
      $('#segmentInput').value = chosen.name;
      playSound('success');
      renderAll();
      toast(`Modelo escolhido: ${chosen.name}`);
      document.getElementById('montador').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderSiteTypes() {
  $('#siteTypeOptions').innerHTML = siteTypes.map(type => `
    <label class="option-card ${state.siteType === type.id ? 'active' : ''}">
      <input type="radio" name="siteType" value="${type.id}" ${state.siteType === type.id ? 'checked' : ''} />
      <strong>${type.name}</strong>
      <small>${type.desc}</small>
      <small>A partir de ${formatBRL(type.price)}</small>
    </label>
  `).join('');
  $$('#siteTypeOptions .option-card').forEach(card => {
    card.addEventListener('click', () => {
      state.siteType = card.querySelector('input').value;
      playSound();
      renderAll(false);
    });
  });
}

function renderStyles() {
  $('#styleOptions').innerHTML = styles.map(s => `
    <label class="select-chip ${state.style === s.id ? 'active' : ''}">
      <input type="radio" name="style" value="${s.id}" ${state.style === s.id ? 'checked' : ''} />
      ${s.name}
    </label>
  `).join('');
  $$('#styleOptions .select-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.style = chip.querySelector('input').value;
      playSound();
      renderAll(false);
    });
  });
}

function renderCovers() {
  $('#coverOptions').innerHTML = covers.map(c => `
    <label class="select-chip ${state.cover === c.id ? 'active' : ''}">
      <input type="radio" name="cover" value="${c.id}" ${state.cover === c.id ? 'checked' : ''} />
      ${c.name}${c.price ? ` +${formatBRL(c.price)}` : ''}
    </label>
  `).join('');
  $$('#coverOptions .select-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.cover = chip.querySelector('input').value;
      playSound();
      renderAll(false);
    });
  });
}

function renderPages() {
  $('#pageOptions').innerHTML = pages.map(p => `
    <label class="check-card ${state.pages.has(p.id) ? 'active' : ''}">
      <input type="checkbox" value="${p.id}" ${state.pages.has(p.id) ? 'checked' : ''} />
      <strong>${p.name}${p.price ? ` • +${formatBRL(p.price)}` : ''}</strong>
      <small>${p.desc}</small>
    </label>
  `).join('');
  $$('#pageOptions .check-card').forEach(card => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      const id = card.querySelector('input').value;
      if (state.pages.has(id)) state.pages.delete(id); else state.pages.add(id);
      playSound();
      renderAll(false);
    });
  });
}

function renderExtrasTabs() {
  const cats = [...new Set(extras.map(e => e.cat))];
  $('#extrasTabs').innerHTML = cats.map(cat => `
    <button class="extras-tab ${state.extrasCat === cat ? 'active' : ''}" type="button" data-cat="${cat}">${cat}</button>
  `).join('');
  $$('#extrasTabs .extras-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.extrasCat = tab.dataset.cat;
      playSound();
      renderExtrasTabs();
      renderExtras();
    });
  });
}

function renderExtras() {
  const filtered = extras.filter(e => e.cat === state.extrasCat);
  $('#extraOptions').innerHTML = filtered.map(e => {
    const suffix = e.billing === 'mês' ? '/mês' : e.billing === 'ano' ? '/ano' : '';
    return `
      <label class="check-card ${state.extras.has(e.id) ? 'active' : ''}">
        <input type="checkbox" value="${e.id}" ${state.extras.has(e.id) ? 'checked' : ''} />
        <strong>${e.name}${e.price ? ` • +${formatBRL(e.price)}${suffix}` : ' • incluso'}</strong>
        <small>${e.desc}</small>
      </label>
    `;
  }).join('');
  $$('#extraOptions .check-card').forEach(card => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      const id = card.querySelector('input').value;
      if (state.extras.has(id)) state.extras.delete(id); else state.extras.add(id);
      playSound();
      renderAll(false);
    });
  });
}

function renderPayments() {
  $('#paymentOptions').innerHTML = payments.map(p => `
    <label class="select-chip ${state.payment === p.id ? 'active' : ''}">
      <input type="radio" name="payment" value="${p.id}" ${state.payment === p.id ? 'checked' : ''} />
      ${p.name}
    </label>
  `).join('');
  $$('#paymentOptions .select-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.payment = chip.querySelector('input').value;
      playSound();
      renderAll(false);
    });
  });
}

function renderHeadlines() {
  $('#headlineGrid').innerHTML = headlines.map(item => `
    <article class="headline-card"><h3>${item.h}</h3><p>${item.p}</p></article>
  `).join('');
}

function getPreviewCopy() {
  const t = getTemplate();
  const business = $('#businessName').value.trim() || 'Seu negócio';
  const segment = $('#segmentInput').value.trim() || t.name;
  const cover = state.cover;

  const titles = {
    simples: `${business} com presença online simples e bonita.`,
    oferta: `${business}: uma oferta clara para transformar visitantes em clientes.`,
    catalogo: `Veja produtos, escolha rápido e fale com ${business}.`,
    agenda: `Agende seu horário com ${business} em poucos cliques.`,
    video: `Conheça ${business} em uma apresentação rápida e visual.`,
    premium: `${business} com um site profissional, leve e memorável.`
  };

  const descriptions = {
    landing: `Uma página focada em vender ${segment.toLowerCase()} com botão direto para contato.`,
    institucional: `Um site completo para apresentar serviços, história, diferenciais e contato.`,
    loja: `Uma loja com produtos organizados, vitrine visual e pedido facilitado.`,
    delivery: `Um cardápio digital fácil de navegar, com combos, adicionais e pedido rápido.`,
    portfolio: `Um portfólio visual para mostrar trabalhos, autoridade e facilitar propostas.`,
    agenda: `Uma página para explicar o atendimento e incentivar agendamentos pelo WhatsApp.`,
    curso: `Uma página de curso com módulos, benefícios, bônus e inscrição.`,
    sistema: `Uma estrutura com painel, recursos internos e automações conforme a necessidade.`
  };

  return {
    business,
    segment,
    title: titles[cover] || titles.simples,
    desc: descriptions[state.siteType] || descriptions.landing,
    tag: `${getType().name} • ${getStyle().name}`,
    icon: t.icon
  };
}

function renderPreview() {
  const preview = $('#sitePreview');
  const style = getStyle();
  const copy = getPreviewCopy();
  preview.className = `site-preview ${style.theme}`;

  $('#previewNameSmall').textContent = copy.business;
  $('#previewUrl').textContent = `bgsites.com/${copy.business.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'preview'}`;
  $('#previewTag').textContent = copy.tag;
  $('#previewTitle').textContent = copy.title;
  $('#previewDesc').textContent = copy.desc;
  $('#previewArt').textContent = copy.icon;
  $('#previewCta').textContent = state.siteType === 'delivery' || state.siteType === 'loja' ? 'Fazer pedido' : state.siteType === 'agenda' ? 'Agendar agora' : 'Chamar no WhatsApp';

  const selectedPages = selectedList(pages, state.pages).slice(0, 6);
  $('#previewSections').innerHTML = selectedPages.map(p => `
    <div class="preview-section"><b>${p.name}</b><i></i><i></i><i></i></div>
  `).join('') || `<div class="preview-section"><b>Início</b><i></i><i></i><i></i></div>`;
}

function buildSummary() {
  const prices = calculatePrice();
  const type = getType();
  const template = getTemplate();
  const style = getStyle();
  const cover = getCover();
  const business = $('#businessName').value.trim() || 'Não informado';
  const segment = $('#segmentInput').value.trim() || template.name;
  const city = $('#cityInput').value.trim() || 'Não informado';
  const notes = $('#notesInput').value.trim() || 'Sem observações';
  const payment = payments.find(p => p.id === state.payment)?.name || 'Pix';
  const pageNames = selectedList(pages, state.pages).map(p => p.name).join(', ') || 'Nenhuma página selecionada';
  const extraNames = selectedList(extras, state.extras).map(e => {
    const suffix = e.billing === 'mês' ? '/mês' : e.billing === 'ano' ? '/ano' : '';
    return `${e.name} (${e.price ? formatBRL(e.price) + suffix : 'incluso'})`;
  }).join(', ') || 'Nenhum extra selecionado';

  return `Olá, vim pelo site da BG Sites e quero um orçamento profissional.\n\n` +
    `📌 Negócio: ${business}\n` +
    `🏷️ Segmento: ${segment}\n` +
    `📍 Cidade/região: ${city}\n\n` +
    `🧩 Modelo escolhido: ${template.name}\n` +
    `🌐 Tipo de site: ${type.name}\n` +
    `🎨 Estilo visual: ${style.name}\n` +
    `🖼️ Capa desejada: ${cover.name}\n` +
    `📦 Quantidade aproximada de itens/produtos: ${state.items}\n\n` +
    `📄 Páginas/seções: ${pageNames}\n\n` +
    `⚙️ Funcionalidades/extras: ${extraNames}\n\n` +
    `💳 Forma de pagamento preferida: ${payment}\n` +
    `💰 Valor estimado do projeto: ${formatBRL(prices.total)}\n` +
    `${prices.discount ? `✅ Desconto aplicado: ${formatBRL(prices.discount)}\n` : ''}` +
    `${prices.recurringMonthly ? `🔁 Custos mensais escolhidos: ${formatBRL(prices.recurringMonthly)}/mês\n` : ''}` +
    `${prices.recurringYearly ? `📅 Custos anuais escolhidos: ${formatBRL(prices.recurringYearly)}/ano\n` : ''}` +
    `\n📝 Observação: ${notes}\n\n` +
    `Quero confirmar os detalhes, prazo e como fechar o pagamento por Pix ou Mercado Pago.`;
}

function renderPrice() {
  const prices = calculatePrice();
  const type = getType();
  const cover = getCover();
  const selectedPages = selectedList(pages, state.pages);
  const selectedExtras = selectedList(extras, state.extras);
  const totalFormatted = formatBRL(prices.total);

  $('#totalPrice').textContent = totalFormatted;
  $('#stickyPrice').textContent = totalFormatted;
  $('#heroPrice').textContent = totalFormatted;
  $('#discountBadge').classList.toggle('hidden', prices.discount <= 0);

  const visibleDetails = [
    ['Base do site', formatBRL(type.price)],
    ['Capa escolhida', cover.price ? `+${formatBRL(cover.price)}` : 'inclusa'],
    ['Páginas/seções', selectedPages.length ? `+${formatBRL(prices.pagesTotal)}` : 'R$ 0,00'],
    ['Extras únicos', `+${formatBRL(prices.oneTimeExtras)}`]
  ];
  if (prices.itemsExtra) visibleDetails.push(['Itens/produtos', `+${formatBRL(prices.itemsExtra)}`]);
  if (prices.discount) visibleDetails.push(['Desconto acima de R$ 800', `-${formatBRL(prices.discount)}`]);
  if (prices.recurringMonthly) visibleDetails.push(['Recorrente mensal', `${formatBRL(prices.recurringMonthly)}/mês`]);
  if (prices.recurringYearly) visibleDetails.push(['Recorrente anual', `${formatBRL(prices.recurringYearly)}/ano`]);

  $('#priceDetails').innerHTML = visibleDetails.map(([label, value]) => `
    <div class="detail-line"><span>${label}</span><strong>${value}</strong></div>
  `).join('');

  const message = encodeURIComponent(buildSummary());
  $('#whatsappButton').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function syncInputs() {
  $('#itemsValue').textContent = state.items;
}

function attachGeneralListeners() {
  ['businessName', 'segmentInput', 'cityInput', 'notesInput'].forEach(id => {
    $(`#${id}`).addEventListener('input', () => {
      renderPreview();
      renderPrice();
    });
  });
  $('#itemsRange').addEventListener('input', (event) => {
    state.items = Number(event.target.value);
    syncInputs();
    renderPreview();
    renderPrice();
  });
  $('#soundToggle').addEventListener('click', async () => {
    state.sound = !state.sound;
    const btn = $('#soundToggle');
    btn.textContent = state.sound ? 'Som: on' : 'Som: off';
    btn.classList.toggle('active', state.sound);
    btn.setAttribute('aria-pressed', String(state.sound));
    playSound('success');
    toast(state.sound ? 'Som ativado nos cliques.' : 'Som desligado.');
  });
  $('#copyButton').addEventListener('click', async () => {
    const text = buildSummary();
    try {
      await navigator.clipboard.writeText(text);
      toast('Resumo copiado.');
      playSound('success');
    } catch (err) {
      toast('Não foi possível copiar automaticamente.');
    }
  });
}

function renderAll(includeTemplates = true) {
  if (includeTemplates) {
    renderFilters();
    renderTemplates();
  }
  renderSiteTypes();
  renderStyles();
  renderCovers();
  renderPages();
  renderExtrasTabs();
  renderExtras();
  renderPayments();
  syncInputs();
  renderPreview();
  renderPrice();
}

function init() {
  renderHeadlines();
  attachGeneralListeners();
  renderAll(true);
}

document.addEventListener('DOMContentLoaded', init);
