// ---- Configuração ----
// Taxas de Barra do Garças em reais. Altere apenas o valor do bairro desejado.
// Taxas de entrega de Barra do Garças.
// Os bairros confirmados como gratuitos permanecem com valor zero; os demais
// que ainda não tinham uma taxa definida recebem a taxa padrão de R$ 6,00.
const BARRA_NEIGHBORHOOD_FEES = Object.freeze({
  "Abel Lira": 0,
  "Alto Da Boa Vista": 6,
  "Anchieta": 15,
  "Barra Alimentos": 0,
  "Beira Rio": 6,
  "BR-070": 0,
  "Bairro Campinas": 6,
  "Centro": 6,
  "Chácaras Sâo José": 0,
  "Cidade Jardim": 0,
  "Cidade Universitária": 0,
  "Condomínio Parque da Serra": 15,
  "Cristino Cortes": 0,
  "De Fátima": 6,
  "Dermat (Mª Lucia)": 6,
  "Domingos Mariano": 6,
  "IFMT": 0,
  "BNH": 10,
  "Jardim Amazonia l": 8,
  "Jardim Amazonia ll": 8,
  "Jardim araguaia": 6,
  "Jardim Bela Vista": 0,
  "Jardim Cuiabá": 6,
  "Jardim das Garças": 6,
  "Jardim das Mangueiras": 8,
  "Jardim dos Ipês": 0,
  "Jardim Floresta": 8,
  "Jardim Floresta I": 8,
  "Jardim Paraiso": 10,
  "Jardim Petrópolis": 0,
  "Jardim Pitaluga": 6,
  "Jardim Rainha": 6,
  "Jardim São Sebastião": 6,
  "Jardim São Sebastião II": 6,
  "Jardim Toledo": 6,
  "Jardim Vista Alegre": 6,
  "Jardim Vista Alegre II": 6,
  "Jard. Rodrigues": 6,
  "João XXIII": 6,
  "Loteamento do Garças": 0,
  "Loteamento Lacerda": 0,
  "Loteamento Solar Ville": 0,
  "Madre Marta": 6,
  "Morada do Sol": 15,
  "Nova Barra": 0,
  "Nova Barra do Garças": 0,
  "Novo Horizonte": 0,
  "Ouro Fino": 0,
  "Palmares": 0,
  "Parque dos Tubarões": 15,
  "Piracema": 0,
  "Recanto Casarão": 6,
  "Recanto das Acácias": 15,
  "Remanescente I": 15,
  "Remanescente II": 15,
  "Remanescente III": 15,
  "Remanescente IV": 15,
  "Residencial Águas Quentes": 15,
  "Residencial Bom Pastor": 6,
  "Residencial Carvalho I e II": 0,
  "Residencial GARÇAS": 0,
  "Residencial Jardim Nova Canaã": 0,
  "RESIDENCIAL JARDINS": 0,
  "Residencial Monte Sinai": 6,
  "Residencial Peixinho": 0,
  "Residencial Roncador": 6,
  "Residencial São Conrado": 6,
  "Residencial Serra Azul": 8,
  "Residencial TAMBURI": 0,
  "Residencial Wilmar Peres de Farias": 0,
  "Bairro Santa Rosa": 6,
  "Bairro Santo Antonio": 6,
  "Bairro São Benedito": 6,
  "São João": 6,
  "São José": 0,
  "Sena Marques": 6,
  "SERRA ALTA": 0,
  "Serra Dourada": 0,
  "Setor Cidade Velha": 6,
  "Setor Industrial": 10,
  "Setor Sul I": 6,
  "Setor Sul II": 6,
  "Setor Sul III": 6,
  "Setor Sul IV": 6,
  "Setor Sul V": 6,
  "Bairro União": 6,
  "UPA": 0,
  "Vila Maria": 0,
  "Vila Maria Gomes": 0,
  "Vila Varjão": 6,
  "Vila Varjão II": 6,
  "V. M. Carmerino": 6,
  "Zeca Ribeiro": 6,
  "V. Serrinha": 6,
});
const BARRA_DEFAULT_FEE = 0; // Bairro ainda não cadastrado, somente em Barra do Garças.
function normalizeNeighborhood(value) { return String(value || '').replace(/^bairro\s+/i,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,''); }
function matchNeighborhood(value) {
  const normalized = normalizeNeighborhood(value);
  const aliases = {moema:"Jardim das Mangueiras",jardimmoema:"Jardim das Mangueiras",mangueiras:"Jardim das Mangueiras",jardimmangueiras:"Jardim das Mangueiras",bnh:"BNH",jardimamazoniabnh:"BNH",amazonia:"BNH",jardimamazonia:"BNH",jardimamazoniai:"Jardim Amazonia l",jardimamazoniaii:"Jardim Amazonia ll",amazoniai:"Jardim Amazonia l",amazoniaii:"Jardim Amazonia ll",dermat:"Dermat (Mª Lucia)",marialucia:"Dermat (Mª Lucia)",jardimmarialucia:"Dermat (Mª Lucia)",coopema:"Cristino Cortes",jardimcristinocortes:"Cristino Cortes",cristianocortes:"Cristino Cortes",setorcristinocortes:"Cristino Cortes",residencialtambury:"Residencial Tamburi",tambury:"Residencial Tamburi",jardimourofino:"Ouro Fino",saopaulo:"Zeca Ribeiro",jardimsaopaulo:"Zeca Ribeiro",loteamentozecaribeiro:"Zeca Ribeiro",zecaribeiro:"Zeca Ribeiro",jardimrodrigues:"Bairro Santo Antonio",jardimrodrigueseregiao:"Bairro Santo Antonio",jardimsenamarques:'Sena Marques',jardimpiracema:'Piracema',jardimpalmares:'Palmares',vilasaojose:'São José',jardimnovabarranorte:'Nova Barra',jardimnovabarrasul:'Nova Barra',novabarranorte:'Nova Barra',novabarrasul:'Nova Barra',jardimmoradadosol:'Morada do Sol',jdmoradadosol:'Morada do Sol',residencialmoradadosol:'Morada do Sol',lotmoradadosol:'Morada do Sol',loteamentomoradadosol:'Morada do Sol',parquedaserra:'Condomínio Parque da Serra',residencialparquedaserra:'Condomínio Parque da Serra',loteamentorecantodasacacias:'Recanto das Acácias',aguasquentes:'Residencial Águas Quentes',resaguasquentes:'Residencial Águas Quentes'};
  return aliases[normalized] || Object.keys(BARRA_NEIGHBORHOOD_FEES).find(name=>normalizeNeighborhood(name)===normalized) || "";
}
function neighborhoodFee(value) {
  if (!String(value || "").trim()) return null;
  return BARRA_NEIGHBORHOOD_FEES[matchNeighborhood(value)] ?? BARRA_DEFAULT_FEE;
}
const DELIVERY_CITIES = ['Barra do Garças','Pontal do Araguaia','Aragarças'];
function suggestCity(value) {
  document.getElementById('deliveryCity').value = DELIVERY_CITIES.find(city=>normalizeNeighborhood(city)===normalizeNeighborhood(value)) || '';
}
function deliveryFee() {
  const city=document.getElementById('deliveryCity').value;
  if (!city) return null;
  if (isRouteCity(city)) {
    const target=deliveryRouteTarget();
    if (!target || deliveryRoute.key!==target.key || deliveryRoute.status!=='ready') return null;
    return window.CASA_DELIVERY_ROUTES?.feeForDistance(city,deliveryRoute.distanceMeters) ?? null;
  }
  if (city==='Barra do Garças') return neighborhoodFee(selectedNeighborhood());
  return null;
}
function orderTotal() { return cartTotal() + (deliveryFee() ?? 0); }
function syncOtherAddress() {
  if (manualDeliveryAddressAtPin!==document.getElementById('custAddress').value.trim()) {
    manualDeliveryLocation=null;
    document.getElementById('deliveryPinStatus').textContent='';
    document.getElementById('deliveryPinPanel').hidden=true;
  }
  const parts=document.getElementById('custAddress').value.split(' - ').map(value=>value.trim());
  suggestCity(canonicalCity(parts.at(-1)));
  suggestNeighborhood(parts.length>=3 ? parts[1] : '');
}
function selectedNeighborhood() { const value=document.getElementById('deliveryNeighborhood').value; return value==='other' ? document.getElementById('otherNeighborhood').value.trim() : value; }
function suggestNeighborhood(value) {
  const select=document.getElementById('deliveryNeighborhood');
  const match=matchNeighborhood(value);
  select.value=match || (value ? 'other' : '');
  document.getElementById('otherNeighborhood').value=match ? '' : value;
  updateNeighborhood();
}
function updateNeighborhood() {
  const other=document.getElementById('deliveryNeighborhood').value==='other';
  document.getElementById('otherNeighborhoodLabel').hidden=!other;
  const neighborhood=selectedNeighborhood();
  document.getElementById('deliveryPinOpen').hidden=deliveryMode !== 'other';
  refreshDeliveryRoute();
  const fee=deliveryFee();
  document.getElementById('deliveryCorrection').hidden = deliveryMode === 'current';
  document.getElementById('deliveryCorrection').open = fee === null && deliveryMode !== 'current' && !isRouteCity(document.getElementById('deliveryCity').value);
  setDeliveryFeeStatus(isRouteCity(document.getElementById('deliveryCity').value) ? routeFeeStatus() : fee===null ? (deliveryMode === 'current' ? 'Aguardando identificação automática do bairro e da cidade.' : 'Selecione a cidade e o bairro da entrega.') : fee===0 ? 'Entrega grátis para este bairro.' : `Taxa de entrega: ${fmtBRL(fee)}`);
  renderCartBar();
  updateConfirmState();
}
function buildNeighborhoodOptions() { document.getElementById('deliveryNeighborhood').innerHTML='<option value="">Selecione o bairro</option>'+Object.keys(BARRA_NEIGHBORHOOD_FEES).map(name=>`<option value="${name}">${name}</option>`).join('')+'<option value="other">Outro bairro</option>'; }
const WHATSAPP_PHONE = "5566992600308"; // (66) 99260-0308 — troque se precisar

// ---- Catálogo ----
const MARMITAS = [
  { name: "Marmita Premium", image: "assets/marmitas/premium.webp", desc: "Sonho de Valsa, Ouro Branco, Creme de Avelã e Creme de Ninho" },
  { name: "Marmita Verão", image: "assets/marmitas/verao.webp", desc: "Kiwi, morango e banana" },
  { name: "Marmita Duplo Sabor", image: "assets/marmitas/duplo-sabor.webp", desc: "Metade açaí, metade cupuaçu", free: "Grátis granola" },
  { name: "Marmita da Felicidade", image: "assets/marmitas/felicidade.webp", desc: "Creme de avelã, chocoball, disquete, ovomaltine e creme de ninho" },
  { name: "Marmita Tradição", image: "assets/marmitas/tradicao.webp", desc: "Granola, leite condensado, leite em pó, paçoca e banana" },
  { name: "Marmita da Casa", image: "assets/marmitas/casa.webp", desc: "Banana, morango, kiwi, creme de avelã e creme de ninho" },
  { name: "Marmita Cupuaçu", image: "assets/marmitas/cupuacu.webp", desc: "Cupuaçu puro e cremoso", free: "Grátis granola" },
];
const MARMITA_PRICE = 40;

const SIZES = [
  { label: "300ml", price: 20 },
  { label: "480ml", price: 25 },
  { label: "600ml", price: 27 },
];

const COPOS = [
  { name: "Copo Premium", image: "assets/copos/premium.webp", desc: "Sonho de Valsa, Ouro Branco, Creme de Avelã e Creme de Ninho" },
  { name: "Copo Duplo Sabor", image: "assets/copos/duplo-sabor.webp", desc: "Metade açaí, metade cupuaçu", free: "Grátis granola" },
  { name: "Copo Verão", image: "assets/copos/verao.webp", desc: "Kiwi, morango e banana" },
  { name: "Copo Tradição", image: "assets/copos/tradicao.webp", desc: "Granola, leite condensado, leite em pó, paçoca e banana" },
  { name: "Copo Felicidade", image: "assets/copos/felicidade.webp", desc: "Creme de avelã, chocoball, disquete, ovomaltine e creme de ninho" },
  { name: "Copo Cupuaçu", image: "assets/copos/cupuacu.webp", desc: "Cupuaçu puro e cremoso", free: "Grátis granola" },
];

const CASA = { name: "Copo da Casa", desc: "Banana, morango, kiwi, creme de avelã e creme de ninho", size: "600ml", price: 35 };

const ADICIONAIS = [
  { name: "Leite em pó", price: 3 },
  { name: "Leite condensado", price: 3 },
  { name: "Morango", price: 6 },
  { name: "Banana", price: 3 },
  { name: "Kiwi", price: 6 },
  { name: "Sonho de Valsa", price: 4 },
  { name: "Ouro Branco", price: 4 },
  { name: "Creme de Ninho", price: 5 },
  { name: "Paçoca", price: 2 },
  { name: "Chocoball", price: 3 },
  { name: "Disquete", price: 3 },
  { name: "Ovomaltine", price: 5 },
  { name: "Granola", price: 3 },
  { name: "Creme de Avelã", price: 6 },
];

// Cada produto/tamanho mantém um rascunho independente do carrinho.
const ITEMS = [];
const drafts = {};
const cart = [];
const iosCheckout = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let iosLocationExplained = false, iosRetryPending = false;
const iosDraftKey = 'casa-acai-ios-recovery';
let nextCartId = 0;

function regItem(label, price, category) {
  const name = label.replace(/ \(\d+ml\)$/, '');
  const product = [...MARMITAS, ...COPOS, CASA].find(p => p.name === name);
  const ingredients = name.includes('Cupuaçu') ? ['Granola'] : name.includes('Duplo Sabor') ? ['Açaí', 'Cupuaçu', 'Granola'] : (product?.desc || '').replace(/ e /g, ', ').split(', ').filter(Boolean).map(text => text[0].toUpperCase()+text.slice(1));
  const group = category+'|'+name;
  const i = ITEMS.push({ label, price, category, ingredients, group }) - 1;
  drafts[i] = { qty: 1, extras: {}, removed: [] };
  return i;
}
function includedIngredientsHtml(i) {
  const item = ITEMS[i];
  return `<div class="included-ingredients">${item.ingredients.map((name,j) => `<button type="button" class="ingredient-chip" data-ingredient-group="${i}" data-ingredient="${j}" aria-pressed="false" aria-label="Retirar ${name}" onclick="toggleIngredient(${i},${j})"><span>${name}</span><span class="ingredient-icon" aria-hidden="true">×</span></button>`).join('')}</div><p class="ingredients-hint">Toque no × para retirar um ingrediente. Toque novamente para recolocar.</p>`;
}
function refreshIngredients(i) {
  const item = ITEMS[i];
  (document.querySelectorAll?.(`[data-ingredient-group="${i}"]`) || []).forEach(button => {
    const j = Number(button.dataset.ingredient), removed = drafts[i].removed.includes(j);
    button.classList.toggle('is-removed', removed);
    button.setAttribute('aria-pressed', String(removed));
    button.setAttribute('aria-label', `${removed ? 'Recolocar' : 'Retirar'} ${item.ingredients[j]}`);
    button.querySelector('.ingredient-icon').textContent = removed ? '+' : '×';
  });
}
function toggleIngredient(i,j) {
  const removed = drafts[i].removed.includes(j);
  ITEMS.forEach((item,k) => {
    if (item.group !== ITEMS[i].group) return;
    drafts[k].removed = removed ? drafts[k].removed.filter(n => n !== j) : [...new Set([...drafts[k].removed,j])].sort((a,b)=>a-b);
    refreshIngredients(k);
  });
}
function fmtBRL(n) {
  return "R$ " + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function draftPrice(i) {
  return ITEMS[i].price + Object.entries(drafts[i].extras)
    .reduce((sum, [a, qty]) => sum + ADICIONAIS[a].price * qty, 0);
}
function productHtml(i, size) {
  const item = ITEMS[i];
  return `<details class="product-option" id="product-${i}" ontoggle="scrollProductOptions(this)">
    <summary aria-label="Personalizar ${item.label}">
      <span class="item-row-info"><span class="item-row-size">${size}</span>
      <span class="item-row-price">${fmtBRL(item.price)}</span></span>
      <span class="customize-label">Escolher <span class="option-chevron" aria-hidden="true">⌄</span></span>
    </summary>
    <div class="product-customizer">
      <h4>Adicionais pagos</h4>
      <p class="extras-hint">Opcionais · até 1 de cada por produto</p>
      <div class="product-extras">${ADICIONAIS.map((a, j) => `
        <div class="add-row">
          <div class="add-row-info"><span class="add-row-name">${a.name}</span>
          <span class="add-row-price">+ ${fmtBRL(a.price)}</span></div>
          <div class="stepper">
            <button type="button" id="extra-minus-${i}-${j}" disabled aria-label="Remover ${a.name} de ${item.label}" onclick="changeExtra(${i}, ${j}, -1)">−</button>
            <span class="qty-count" id="extra-qty-${i}-${j}">0</span>
            <button type="button" id="extra-plus-${i}-${j}" aria-label="Acrescentar ${a.name} a ${item.label}" onclick="changeExtra(${i}, ${j}, 1)">+</button>
          </div>
        </div>`).join('')}</div>
      <div class="product-price-breakdown" id="breakdown-${i}" aria-live="polite"></div>
      <div class="product-actions">
        <div class="stepper">
          <button type="button" id="draft-minus-${i}" disabled aria-label="Diminuir quantidade de ${item.label}" onclick="changeDraftQty(${i}, -1)">−</button>
          <span class="qty-count" id="draft-qty-${i}">1</span>
          <button type="button" aria-label="Aumentar quantidade de ${item.label}" onclick="changeDraftQty(${i}, 1)">+</button>
        </div>
        <button type="button" class="product-add" onclick="addProduct(${i})">Adicionar <span id="draft-total-${i}" aria-live="polite">${fmtBRL(item.price)}</span></button>
      </div>
      <p class="product-feedback" id="feedback-${i}" role="status"></p>
    </div>
  </details>`;
}
function scrollProductOptions(option) {
  if (!option.open) return;
  requestAnimationFrame(() => {
    if (!option.open) return;
    const summary = option.querySelector('summary');
    const nav = document.querySelector('nav');
    const visibleTop = nav ? nav.getBoundingClientRect().bottom : 0;
    // Pequeno avanço, mantendo a opção escolhida visível abaixo do menu fixo.
    const distance = Math.min(96, Math.max(0, summary.getBoundingClientRect().top - visibleTop - 12));
    if (distance > 0) window.scrollBy({top:distance, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  });
}

function buildMarmitas() {
  document.getElementById('marmitasGrid').innerHTML = MARMITAS.map(m => {
    const i = regItem(`${m.name} (750ml)`, MARMITA_PRICE, 'Marmitas');
    return `<div class="item-card">${m.image ? `<div class="marmita-visual"><img src="${m.image}" alt="${m.name}" width="1343" height="1171" loading="lazy" decoding="async"></div>` : ''}<h3>${m.name}</h3>${includedIngredientsHtml(i)}
      <div class="item-rows">${productHtml(i, '750ml')}</div></div>`;
  }).join('');
}
function buildCopos() {
  document.getElementById('coposGrid').innerHTML = COPOS.map(c => {
    let firstItem;
    const rows = SIZES.map(size => {
      const i = regItem(`${c.name} (${size.label})`, size.price, 'Copos');
      firstItem ??= i;
      return productHtml(i, size.label);
    }).join('');
    return `<div class="item-card">${c.image ? `<div class="copo-visual"><img src="${c.image}" alt="${c.name}" width="640" height="640" loading="lazy" decoding="async"></div>` : ''}<h3>${c.name}</h3>${includedIngredientsHtml(firstItem)}
      <div class="item-rows">${rows}</div></div>`;
  }).join('');
}
function buildCasa() {
  const i = regItem(`${CASA.name} (${CASA.size})`, CASA.price, 'Copo da Casa');
  document.getElementById('casaFeature').innerHTML = `<div class="casa-feature-info">
    <h3>${CASA.name}</h3>${includedIngredientsHtml(i)}</div>
    <div class="casa-customizer">${productHtml(i, CASA.size)}</div>`;
}
function updateDraft(i) {
  const draft = drafts[i];
  document.getElementById(`draft-qty-${i}`).textContent = draft.qty;
  document.getElementById(`draft-minus-${i}`).disabled = draft.qty <= 1;
  ADICIONAIS.forEach((a, j) => {
    const qty = draft.extras[j] || 0;
    document.getElementById(`extra-qty-${i}-${j}`).textContent = qty;
    document.getElementById(`extra-minus-${i}-${j}`).disabled = qty === 0;
    document.getElementById(`extra-plus-${i}-${j}`).disabled = qty >= 1;
  });
  const price = draftPrice(i);
  document.getElementById(`draft-total-${i}`).textContent = fmtBRL(price * draft.qty);
  document.getElementById(`breakdown-${i}`).textContent =
    `Base ${fmtBRL(ITEMS[i].price)} + adicionais ${fmtBRL(price - ITEMS[i].price)} = ${fmtBRL(price)} por unidade`;
}
function changeExtra(i, a, delta) {
  const next = Math.min(1, Math.max(0, (drafts[i].extras[a] || 0) + delta));
  if (next) drafts[i].extras[a] = next;
  else delete drafts[i].extras[a];
  document.getElementById(`feedback-${i}`).textContent = '';
  updateDraft(i);
}
function changeDraftQty(i, delta) {
  drafts[i].qty = Math.max(1, drafts[i].qty + delta);
  document.getElementById(`feedback-${i}`).textContent = '';
  updateDraft(i);
}
function addProduct(i) {
  const extras = Object.entries(drafts[i].extras).map(([a, qty]) => ({ ...ADICIONAIS[a], qty }));
  // Copia a configuração: alterações posteriores nunca mudam um item já adicionado.
  const removed = drafts[i].removed.map(j => ITEMS[i].ingredients[j]);
  const key = JSON.stringify([i, extras, removed]);
  const existing = cart.find(item => item.key === key);
  if (existing) existing.qty += drafts[i].qty;
  else cart.push({ ...ITEMS[i], id: nextCartId++, key, extras, removed, basePrice: ITEMS[i].price,
    price: draftPrice(i), qty: drafts[i].qty });
  const addedQty = drafts[i].qty;
  drafts[i] = { qty: 1, extras: {}, removed: [] };
  ITEMS.forEach((item,k) => { if (item.group === ITEMS[i].group) { drafts[k].removed = []; refreshIngredients(k); } });
  updateDraft(i);
  document.getElementById(`feedback-${i}`).textContent = `${addedQty === 1 ? 'Item adicionado' : addedQty + ' itens adicionados'} ao carrinho ✓`;
  renderAll();
}
function changeQty(id, delta) {
  const index = cart.findIndex(item => item.id === id);
  if (index < 0) return;
  cart[index].qty = Math.max(0, cart[index].qty + delta);
  if (!cart[index].qty) cart.splice(index, 1);
  renderAll();
}
function cartCount() { return cart.reduce((sum, item) => sum + item.qty, 0); }
function cartTotal() { return cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
function renderCartItems() {
  const el = document.getElementById('cartItems');
  if (!cart.length) {
    el.innerHTML = `<div class="cart-empty">Seu carrinho está vazio.<br>Escolhe um açaí no cardápio 🍇</div>`;
    return;
  }
  el.innerHTML = cart.map(item => `<div class="cart-line"><div class="cart-line-info">
    <h4>${item.label}</h4><span>Base: ${fmtBRL(item.basePrice)} por unidade</span>
    ${item.extras.length ? `<ul class="cart-extras">${item.extras.map(a => `<li>${a.qty}x ${a.name} · + ${fmtBRL(a.price * a.qty)}</li>`).join('')}</ul><span>Adicionais por unidade</span>` : `<p class="cart-no-extras">Sem adicionais</p>`}
    ${(item.removed || []).map(name => `<p class="removed-ingredient">Sem ${name}</p>`).join('')}
    <p class="cart-final-price">${fmtBRL(item.price)} cada · ${fmtBRL(item.price * item.qty)}</p>
    </div><div class="stepper">
    <button type="button" aria-label="Remover uma unidade de ${item.label}" onclick="changeQty(${item.id}, -1)">−</button>
    <span class="qty-count">${item.qty}</span>
    <button type="button" aria-label="Acrescentar uma unidade de ${item.label}" onclick="changeQty(${item.id}, 1)">+</button>
    </div></div>`).join('');
}

// ---- Entrega: localização autorizada ou endereço digitado ----
let deliveryMode = null;
let locationAutoFilledThisSession = false;
function locationConfirmationReady() {
  return document.getElementById('locationVerified').checked && (deliveryMode === 'other' ? !!(document.getElementById('custAddress').value.trim() || manualDeliveryLocation) : deliveryMode === 'current' && locationAutoFilledThisSession);
}
let deliveryLocation = null;
let locationRequestId = 0;
let locationWatch = null;
let locationTimer = null;
function stopLocationCapture() {
  if (locationWatch !== null) navigator.geolocation.clearWatch(locationWatch);
  if (locationTimer !== null) clearTimeout(locationTimer);
  locationWatch = null; locationTimer = null;
}

// Taxas por percurso: somente Pontal e Aragarças; não usa raio em linha reta.
let manualDeliveryLocation=null;
let manualDeliveryAddressAtPin='';
let manualDeliveryCityAtPin='';
let manualPinSession=0;
let manualPinAddressController=null;
let manualPinAddressRequest=0;
function usesInternalRoutes() { return window.CASA_DELIVERY_ROUTES?.provider?.()!=='google'; }
async function openDeliveryPin() {
  const city=document.getElementById('deliveryCity').value,address=document.getElementById('custAddress').value.trim();
  const status=document.getElementById('deliveryPinStatus');
  if(deliveryMode !== 'other') return;
  const session=++manualPinSession;
  status.textContent='Carregando mapa da entrega…';
  try {
    await window.CASA_DELIVERY_MAP.show({city,address,selected:manualDeliveryLocation,onSelect:async location=>{
      // Cada movimento do marcador inicia uma identificação nova; respostas antigas são descartadas.
      if(deliveryMode!=='other'||session!==manualPinSession)return;
      manualDeliveryLocation={latitude:location.latitude,longitude:location.longitude};
      manualDeliveryAddressAtPin='';
      manualDeliveryCityAtPin='';
      resetDeliveryRoute();
      status.textContent='Ponto atualizado. Identificando endereço, bairro e cidade…';
      updateNeighborhood();
      await fillManualPinAddress(location,session);
    }});
    if(session===manualPinSession)status.textContent='Mova o marcador ou toque no mapa. Endereço, bairro e cidade serão atualizados automaticamente.';
  } catch(error) {status.textContent='Não foi possível abrir o mapa. Toque em “Escolher local no mapa” para tentar novamente.';}
}
let deliveryRoute = {key:'',status:'idle',distanceMeters:null};
let deliveryRouteSerial = 0;
let deliveryRouteTimer = null;
let deliveryRouteController = null;
let deliveryRouteTask = null;
const deliveryRouteCache = new Map();
function isRouteCity(city) { return city==='Pontal do Araguaia' || city==='Aragarças'; }
function deliveryRouteTarget() {
  const city=document.getElementById('deliveryCity').value;
  if (!isRouteCity(city)) return null;
  let destination;
  if (deliveryMode==='current' && deliveryLocation && Number.isFinite(deliveryLocation.latitude) && Number.isFinite(deliveryLocation.longitude)) {
    destination={location:{latitude:deliveryLocation.latitude,longitude:deliveryLocation.longitude}};
  } else if (deliveryMode==='other') {
    const address=document.getElementById('custAddress').value.trim().replace(/\s+/g,' ');
    if (!address) return null;
    destination={address};
    if (usesInternalRoutes() && manualDeliveryLocation && manualDeliveryAddressAtPin===document.getElementById('custAddress').value.trim() && manualDeliveryCityAtPin===city) destination.location={...manualDeliveryLocation};
  } else return null;
  return {city,...destination,key:JSON.stringify([city,deliveryMode,destination])};
}
function resetDeliveryRoute() {
  deliveryRouteSerial++;
  if (deliveryRouteTimer!==null) clearTimeout(deliveryRouteTimer);
  deliveryRouteTimer=null;
  if (deliveryRouteController) deliveryRouteController.abort();
  deliveryRouteController=null; deliveryRouteTask=null;
  deliveryRoute={key:'',status:'idle',distanceMeters:null};
}
function setDeliveryFeeStatus(message) {
  const status=document.getElementById('deliveryFeeStatus');
  status.textContent=message;
  status.hidden=!message;
}
function routeFeeStatus() {
  if (deliveryRoute.status==='waiting') return 'Marque o ponto da entrega no mapa para calcular a taxa.';
  if (deliveryRoute.status==='pending') return 'Calculando entrega…';
  if (deliveryRoute.status==='error') return 'Não foi possível calcular a entrega. Confira o endereço ou toque em “Recalcular entrega”.';
  if (deliveryRoute.status==='ready' && deliveryFee()!==null) return '';
  return 'Informe o endereço completo ou use sua localização para calcular a entrega.';
}
function renderDeliveryRoute() {
  const city=document.getElementById('deliveryCity').value;
  const button=document.getElementById('deliveryRouteRetry');
  button.hidden=!isRouteCity(city)||deliveryRoute.status!=='error';
  button.disabled=deliveryRoute.status==='pending';
  if (isRouteCity(city)) setDeliveryFeeStatus(routeFeeStatus());
  renderCartBar(); updateConfirmState();
}
function refreshDeliveryRoute(immediate=false) {
  const target=deliveryRouteTarget();
  const button=document.getElementById('deliveryRouteRetry');
  button.hidden=!isRouteCity(document.getElementById('deliveryCity').value)||deliveryRoute.status!=='error';
  if (!target) {
    if (deliveryRoute.key) resetDeliveryRoute();
    button.disabled=false;button.hidden=true;
    return Promise.resolve();
  }
  if (usesInternalRoutes() && deliveryMode==='other' && !target.location) {
    if(deliveryRoute.key!==target.key)resetDeliveryRoute();
    deliveryRoute={key:target.key,status:'waiting',distanceMeters:null};
    button.hidden=true;button.disabled=false;
    return Promise.resolve();
  }
  if (deliveryRoute.key===target.key) {
    if (deliveryRoute.status!=='pending') return Promise.resolve();
    if (deliveryRouteTask) return deliveryRouteTask;
    if (!immediate) return Promise.resolve();
    if (deliveryRouteTimer!==null) clearTimeout(deliveryRouteTimer);
    deliveryRouteTimer=null;
  } else {
    resetDeliveryRoute();
    const cached=deliveryRouteCache.get(target.key);
    if (cached && Date.now()-cached.at<5*60*1000) {
      deliveryRoute={key:target.key,status:'ready',distanceMeters:cached.distanceMeters,source:cached.source,distanceKind:cached.distanceKind};
      button.disabled=false;button.hidden=true;
      return Promise.resolve();
    }
    deliveryRoute={key:target.key,status:'pending',distanceMeters:null};
    button.hidden=true;
  }
  button.disabled=true;
  const serial=deliveryRouteSerial;
  if (deliveryMode==='other' && !immediate && !usesInternalRoutes()) {
    deliveryRouteTimer=setTimeout(()=>{deliveryRouteTimer=null;void runDeliveryRoute(target,serial);},900);
    return Promise.resolve();
  }
  return runDeliveryRoute(target,serial);
}
function runDeliveryRoute(target,serial) {
  const controller=new AbortController();
  deliveryRouteController=controller;
  const timeout=setTimeout(()=>controller.abort(),20000);
  const task=(async()=>{
    try {
      if(!usesInternalRoutes())await loadGoogleGeocoder();
      if (controller.signal.aborted) throw new Error('Consulta cancelada');
      const result=await window.CASA_DELIVERY_ROUTES.quote({...target,signal:controller.signal});
      if (serial!==deliveryRouteSerial || deliveryRouteTarget()?.key!==target.key) return;
      if (!Number.isFinite(result.distanceMeters) || result.distanceMeters<0) throw new Error('Percurso inválido');
      deliveryRoute={key:target.key,status:'ready',distanceMeters:result.distanceMeters,source:result.source,distanceKind:result.distanceKind};
      deliveryRouteCache.set(target.key,{distanceMeters:result.distanceMeters,source:result.source,distanceKind:result.distanceKind,at:Date.now()});
    } catch(error) {
      if (serial!==deliveryRouteSerial || deliveryRouteTarget()?.key!==target.key) return;
      deliveryRoute={key:target.key,status:'error',distanceMeters:null};
      // Não imprime a chave, o endereço ou a resposta inteira do provedor no console.
      console.warn(usesInternalRoutes()?'Percurso não calculado no mapa interno. Confira o ponto e a cobertura das ruas.':'Consulta do percurso indisponível. Confira Maps JavaScript API, Routes API, faturamento e restrições da chave.');
    } finally {
      clearTimeout(timeout);
      if (serial===deliveryRouteSerial) {
        deliveryRouteController=null; deliveryRouteTask=null;
        renderDeliveryRoute();
      }
    }
  })();
  deliveryRouteTask=task;
  return task;
}
function retryDeliveryRoute() {
  if(usesInternalRoutes() && deliveryMode==='other' && !deliveryRouteTarget()?.location)return openDeliveryPin();
  const target=deliveryRouteTarget();
  if (target) deliveryRouteCache.delete(target.key);
  resetDeliveryRoute();
  const task=refreshDeliveryRoute(true);
  renderDeliveryRoute();
  return task;
}

// Uma consulta de endereço por captura concluída, com cache e cancelamento.
const REVERSE_GEOCODE_URL = 'https://nominatim.openstreetmap.org/reverse';
const addressCache = new Map();
let deliveryAddressParts = { street: '', neighborhood: '', city: '' };
function syncCurrentAddress() {
  const parts = document.getElementById('currentAddress').value.split(' - ').map(part => part.trim());
  deliveryAddressParts = { ...deliveryAddressParts, street: parts[0] || '', neighborhood: parts.length >= 3 ? parts[1] : deliveryAddressParts.neighborhood, city: parts.length >= 3 ? parts.slice(2).join(' - ') : deliveryAddressParts.city };
  suggestCity(deliveryAddressParts.city);
  suggestNeighborhood(deliveryAddressParts.neighborhood);
}
let addressController = null;
let addressLastRequest = 0;
function neighborhoodFromResult(data) {
  const a = data.address || {};
  const namedNeighborhood = a.suburb || a.quarter || a.neighbourhood || a.city_district;
  if (namedNeighborhood) return namedNeighborhood;
  return ['suburb','quarter','neighbourhood','city_district'].includes(data.addresstype) ? data.name || '' : '';
}
async function reverseAddress(location, zoom, signal, format = 'jsonv2') {
  const delay = Math.max(0, 1100 - (Date.now() - addressLastRequest));
  if (delay) await new Promise(resolve => setTimeout(resolve, delay));
  if (signal.aborted) throw new Error('Cancelado');
  addressLastRequest = Date.now();
  const query = new URLSearchParams({format, lat:String(location.latitude), lon:String(location.longitude), zoom:String(zoom), layer:'address', addressdetails:'1', 'accept-language':'pt-BR'});
  return fetchLocationJSON(`${REVERSE_GEOCODE_URL}?${query}`, signal);
}
function canonicalCity(value) {
  return DELIVERY_CITIES.find(city => normalizeNeighborhood(city) === normalizeNeighborhood(value || '')) || '';
}
function cityFromResult(data) {
  const a = data.address || {};
  return [a.city, a.town, a.municipality, a.village, a.county, data.addresstype === 'city' ? data.name : ''].map(canonicalCity).find(Boolean) || '';
}
async function fetchLocationJSON(url, signal) {
  const child = new AbortController();
  const cancel = () => child.abort();
  signal.addEventListener('abort', cancel, {once:true});
  if (signal.aborted) child.abort();
  const timer = setTimeout(cancel, 8000);
  try {
    const response = await fetch(url, {signal:child.signal, referrerPolicy:'origin'});
    if (!response.ok) throw new Error('Consulta de localização indisponível');
    return await response.json();
  } finally { clearTimeout(timer); signal.removeEventListener('abort', cancel); }
}
async function alternativeLocation(location, signal) {
  // Apenas coordenadas atuais autorizadas, enviadas diretamente pelo celular.
  const query = new URLSearchParams({latitude:String(location.latitude), longitude:String(location.longitude), localityLanguage:'pt'});
  const data = await fetchLocationJSON(`https://api.bigdatacloud.net/data/reverse-geocode-client?${query}`, signal);
  if (data.countryCode && data.countryCode !== 'BR') return {city:'', neighborhood:''};
  const administrative = data.localityInfo?.administrative || [];
  const city = [data.city, ...administrative.map(item=>item.name)].map(canonicalCity).find(Boolean) || '';
  const locality = data.localityName || data.locality || '';
  // Uma cidade ou estado nunca é tratado como bairro.
  const forbidden = [...DELIVERY_CITIES, data.city, data.countryName, data.principalSubdivision].filter(Boolean).map(normalizeNeighborhood);
  const neighborhood = locality && !forbidden.includes(normalizeNeighborhood(locality)) ? locality : '';
  return {city, neighborhood};
}
let googleMapsLoader;
function loadGoogleGeocoder() {
  if (window.google?.maps?.Geocoder) return Promise.resolve(window.google.maps.Geocoder);
  if (!window.CASA_GOOGLE_MAPS_KEY || !document.createElement) return Promise.reject(new Error('Google não configurado'));
  if (!googleMapsLoader) googleMapsLoader = new Promise((resolve,reject) => {
    const script = document.createElement('script');
    let timer;
    const fail = () => { clearTimeout(timer); googleMapsLoader = null; script.remove(); reject(new Error('Google Maps indisponível')); };
    window.casaGoogleReady = () => {
      clearTimeout(timer);
      if (window.google?.maps?.Geocoder) resolve(window.google.maps.Geocoder); else fail();
    };
    script.src = 'https://maps.googleapis.com/maps/api/js?' + new URLSearchParams({key:window.CASA_GOOGLE_MAPS_KEY,callback:'casaGoogleReady',v:'weekly',language:'pt-BR',region:'BR',loading:'async'});
    script.async = true; script.onerror = fail;
    timer = setTimeout(fail, 10000);
    document.head.appendChild(script);
  });
  return googleMapsLoader;
}
function parseGoogleAddress(results) {
  const component = (result,types) => {
    for (const type of types) {
      const part = result.address_components?.find(p => p.types?.includes(type));
      if (part) return part.long_name;
    }
    return '';
  };
  const cityOf = result => canonicalCity(component(result,['administrative_area_level_2','locality']));
  const city = results.map(cityOf).find(Boolean) || '';
  const sameCity = results.filter(result => cityOf(result) === city);
  const street = sameCity.map(result=>component(result,['route'])).find(Boolean) || '';
  const neighborhood = sameCity.map(result=>component(result,['neighborhood','sublocality_level_1','sublocality','sublocality_level_2'])).find(Boolean) || '';
  return {street,neighborhood,city,neighborhoodApproximate:false,source:'Google Maps'};
}
async function googleLocation(location,signal) {
  if(usesInternalRoutes())throw new Error('Google desativado; usando referências locais e fontes gratuitas');
  const Geocoder = await loadGoogleGeocoder();
  if (signal.aborted) throw new Error('Cancelado');
  return new Promise((resolve,reject) => {
    const abort = () => finish(new Error('Cancelado'));
    const timer = setTimeout(()=>finish(new Error('Consulta Google excedeu o tempo')),8000);
    let done = false;
    function finish(error,value) {
      if(done)return;done=true;clearTimeout(timer);signal.removeEventListener('abort',abort);
      error ? reject(error) : resolve(value);
    }
    signal.addEventListener('abort',abort,{once:true});
    new Geocoder().geocode({location:{lat:location.latitude,lng:location.longitude}},(results,status)=> {
      if(status==='OK') finish(null,parseGoogleAddress(results || []));
      else finish(new Error('Google Geocoding: '+status));
    });
  });
}
function priorityNeighborhood(location, city) {
  const areas = window.CASA_NEIGHBORHOOD_REFERENCES?.priorityAreas || [];
  if (city !== 'Barra do Garças' || !Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)) return null;
  const x=location.longitude,y=location.latitude;
  // Correções pontuais provisórias: não expandir para o bairro inteiro.
  for (const point of window.CASA_NEIGHBORHOOD_REFERENCES?.localCorrections || []) {
    if (point.city !== city) continue;
    const dy=(point.latitude-y)*111320, dx=(point.longitude-x)*111320*Math.cos(y*Math.PI/180);
    if (Math.hypot(dx,dy)<=point.radiusMeters) return {name:point.name,distanceMeters:Math.hypot(dx,dy),source:'referência da loja'};
  }
  for (const area of areas) {
    if (area.city !== city || !Array.isArray(area.polygon) || area.polygon.length<3) continue;
    let inside=false;
    for(let i=0,j=area.polygon.length-1;i<area.polygon.length;j=i++) {
      const [yi,xi]=area.polygon[i], [yj,xj]=area.polygon[j];
      if((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi) inside=!inside;
    }
    if(inside)return {name:area.name,distanceMeters:0,source:'referência da loja'};
  }
  return null;
}
function mappedNeighborhood(location, city) {
  const data = window.CASA_NEIGHBORHOOD_REFERENCES;
  if (city !== 'Barra do Garças' || !data || !Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)) return null;
  const priority=priorityNeighborhood(location,city);
  if(priority)return priority;
  const radians = degrees => degrees * Math.PI / 180;
  let nearest = null;
  for (const point of data.points) {
    // Bairros de taxa especial não se expandem por proximidade para fora do contorno.
    if(point.boundaryOnly)continue;
    const dy = radians(point.latitude - location.latitude), dx = radians(point.longitude - location.longitude);
    const h = Math.sin(dy/2)**2 + Math.cos(radians(location.latitude))*Math.cos(radians(point.latitude))*Math.sin(dx/2)**2;
    const distance = 6371000 * 2 * Math.asin(Math.sqrt(Math.min(1,h)));
    if (!nearest || distance < nearest.distanceMeters) nearest = {name:point.name,distanceMeters:distance};
  }
  return nearest && nearest.distanceMeters <= data.maximumDistanceMeters ? nearest : null;
}
function nearbyNeighborhood(result, location, city) {
  const resultCity = cityFromResult(result);
  if (!city || !resultCity || city !== resultCity) return '';
  const lat = Number(result.lat), lon = Number(result.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return '';
  const dy = (lat - location.latitude) * 111320;
  const dx = (lon - location.longitude) * 111320 * Math.cos(location.latitude * Math.PI / 180);
  // Aproximação autorizada pela loja, dentro do mesmo município.
  return Math.hypot(dx, dy) <= 2000 ? neighborhoodFromResult(result) : '';
}
async function fillLocationAddress(location, requestId) {
  const field = document.getElementById('currentAddress');
  const initialValue = field.value;
  const status = document.getElementById('addressStatus');
  const key = `${location.latitude.toFixed(5)},${location.longitude.toFixed(5)}`;
  status.textContent = 'Identificando rua, bairro e cidade pela localização…';
  const controller = new AbortController();
  addressController = controller;
  const timeout = setTimeout(() => controller.abort(), 55000);
  try {
    let address = addressCache.get(key);
    if (!address) {
      try { address = await googleLocation(location,controller.signal); }
      catch(error) { if(controller.signal.aborted) throw error; address = {street:'',city:'',neighborhood:'',neighborhoodApproximate:false}; }
      if (!address.street || !address.city || (address.city === 'Barra do Garças' && !address.neighborhood)) {
        let exact = {};
        try { exact = await reverseAddress(location,18,controller.signal); } catch(error) {if(controller.signal.aborted)throw error;}
        const a=exact.address || {}, fallbackCity=cityFromResult(exact);
        if(!address.city || !fallbackCity || address.city===fallbackCity) {
          address.street ||= a.road || a.pedestrian || a.footway || '';
          address.city ||= fallbackCity;
          address.neighborhood ||= neighborhoodFromResult(exact);
        }
      }
      if (address.city === 'Barra do Garças' && !address.neighborhood) {
        const mapped = mappedNeighborhood(location,address.city);
        if (mapped) {
          address.neighborhood = mapped.name;
          address.neighborhoodApproximate = true;
          address.neighborhoodSource = 'mapa cadastral';
          address.neighborhoodReferenceDistance = Math.round(mapped.distanceMeters);
        }
      }
      if (!address.city || (address.city === 'Barra do Garças' && !address.neighborhood)) {
        try {
          const alternative = await alternativeLocation(location, controller.signal);
          if (!alternative.city || (address.city && address.city !== alternative.city)) {
            // Divergência de município não fornece um bairro para cobrança.
          } else {
            address.city ||= alternative.city;
            if (!address.neighborhood && alternative.neighborhood) { address.neighborhood = alternative.neighborhood; address.neighborhoodApproximate = true; }
          }
        } catch (error) { if(controller.signal.aborted) throw error; }
      }
      if (!address.city) {
        try { address.city = cityFromResult(await reverseAddress(location, 10, controller.signal)); } catch (error) { if(controller.signal.aborted) throw error; }
      }
      if (address.city === 'Barra do Garças' && !address.neighborhood) {
        const mapped = mappedNeighborhood(location,address.city);
        if (mapped) {
          address.neighborhood = mapped.name;
          address.neighborhoodApproximate = true;
          address.neighborhoodSource = 'mapa cadastral';
          address.neighborhoodReferenceDistance = Math.round(mapped.distanceMeters);
        }
      }
      if (address.city === 'Barra do Garças' && !address.neighborhood) {
        for (const zoom of [14, 13]) {
          if (controller.signal.aborted || requestId !== locationRequestId) break;
          try {
            const region = await reverseAddress(location, zoom, controller.signal);
            const neighborhood = nearbyNeighborhood(region, location, address.city);
            if (neighborhood) { address.neighborhood = neighborhood; address.neighborhoodApproximate = true; break; }
          } catch (error) { if(controller.signal.aborted) throw error; }
        }
      }
      // Não congela respostas incompletas: uma nova tentativa consulta de novo.
      if (address.city && (address.city !== 'Barra do Garças' || address.neighborhood)) addressCache.set(key, address);
    }
    // Corrige também resultados completos do Google e respostas já em cache.
    const priority=priorityNeighborhood(location,address.city);
    if(priority) {
      address={...address,neighborhood:priority.name,neighborhoodApproximate:true,neighborhoodSource:priority.source};
      addressCache.set(key,address);
    }
    if (requestId !== locationRequestId || deliveryMode !== 'current') return;
    deliveryAddressParts = {...address};
    const filledAutomatically = field.value === initialValue;
    if (filledAutomatically) {
      field.value = [address.street || 'Localização no mapa', address.neighborhood, address.city].filter(Boolean).join(' - ');
      const review = document.getElementById('locationVerified');
      if (review && deliveryLocation && field.value.trim() && (address.street || address.neighborhood || address.city)) {
        locationAutoFilledThisSession = true;
        review.disabled = false;
        review.checked = true;
        updateConfirmState();
      }
    }
    suggestCity(address.city);
    suggestNeighborhood(address.neighborhood);
    if (filledAutomatically && document.getElementById('cartDrawer').classList.contains('open')) {
      document.getElementById('currentAddress').scrollIntoView({
        block: 'center',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
    if (isRouteCity(address.city)) await refreshDeliveryRoute(true);
    if (requestId !== locationRequestId || deliveryMode !== 'current') return;
    if (isRouteCity(address.city)) {
      status.textContent = 'Endereço preenchido automaticamente. Confira o ponto de entrega no mapa.';
      renderDeliveryRoute();
    } else if (deliveryFee() === null) {
      status.textContent = 'Não foi possível identificar a região de entrega. Toque em “Tentar novamente” para consultar a localização de novo.';
      setDeliveryFeeStatus('Região não identificada. A taxa ainda não foi calculada.');
    } else {
      status.textContent = address.neighborhoodSource === 'referência da loja' ? 'Bairro identificado por referência local aproximada. Confira o ponto e o endereço.' : address.neighborhoodSource === 'mapa cadastral' ? 'Bairro preenchido automaticamente por referência próxima do mapa cadastral (aproximado). Confira o ponto de entrega.' : address.neighborhoodApproximate ? 'Endereço preenchido automaticamente; bairro identificado pela região próxima. Confira o ponto no mapa.' : 'Endereço e taxa preenchidos automaticamente. Confira o ponto no mapa.';
    }
    document.getElementById('locationRetry').hidden = false;
    updateConfirmState();
  } catch (error) {
    if (requestId === locationRequestId && deliveryMode === 'current') {
      status.textContent = 'A consulta da região falhou. Toque em “Tentar novamente”.';
      setDeliveryFeeStatus('Não foi possível calcular a taxa pela localização.');
      document.getElementById('locationRetry').hidden = false;
    }
  } finally {
    clearTimeout(timeout);
    if (addressController === controller) addressController = null;
  }
}

// Identifica o endereço do ponto escolhido no mapa sem depender do modo de GPS atual.
async function fillManualPinAddress(location,session) {
  const request=++manualPinAddressRequest;
  if(manualPinAddressController)manualPinAddressController.abort();
  const controller=new AbortController();
  manualPinAddressController=controller;
  const status=document.getElementById('deliveryPinStatus');
  const key=`manual:${location.latitude.toFixed(5)},${location.longitude.toFixed(5)}`;
  try {
    let address=addressCache.get(key);
    if(!address) {
      try { address=await googleLocation(location,controller.signal); }
      catch(error) { if(controller.signal.aborted)throw error; address={street:'',city:'',neighborhood:''}; }
      if(!address.street||!address.city||(address.city==='Barra do Garças'&&!address.neighborhood)) {
        const exact=await reverseAddress(location,18,controller.signal).catch(error=>{if(controller.signal.aborted)throw error;return {};});
        const a=exact.address||{},city=cityFromResult(exact);
        if(!address.city||!city||address.city===city) {
          address.street ||= a.road||a.pedestrian||a.footway||'';
          address.city ||= city;
          address.neighborhood ||= neighborhoodFromResult(exact);
        }
      }
      if(address.city==='Barra do Garças'&&!address.neighborhood) {
        const mapped=mappedNeighborhood(location,address.city);
        if(mapped)address={...address,neighborhood:mapped.name,neighborhoodApproximate:true,neighborhoodSource:mapped.source||'mapa cadastral'};
      }
      if(!address.city) {
        const broad=await reverseAddress(location,10,controller.signal).catch(error=>{if(controller.signal.aborted)throw error;return {};});
        address.city=cityFromResult(broad);
      }
      if(address.city==='Barra do Garças'&&!address.neighborhood) {
        for(const zoom of [14,13]) {
          const region=await reverseAddress(location,zoom,controller.signal).catch(error=>{if(controller.signal.aborted)throw error;return {};});
          const neighborhood=nearbyNeighborhood(region,location,address.city);
          if(neighborhood){address.neighborhood=neighborhood;address.neighborhoodApproximate=true;break;}
        }
      }
      if(address.city)addressCache.set(key,address);
    }
    if(controller.signal.aborted||request!==manualPinAddressRequest||session!==manualPinSession||deliveryMode!=='other')return;
    // Prioriza os contornos e correções locais cadastrados pela loja em Barra do Garças.
    const priority=priorityNeighborhood(location,address.city);
    if(priority)address={...address,neighborhood:priority.name,neighborhoodApproximate:true,neighborhoodSource:priority.source};
    const city=canonicalCity(address.city);
    const street=address.street||'Localização selecionada no mapa';
    const formatted=[street,address.neighborhood,city].filter(Boolean).join(' - ');
    document.getElementById('custAddress').value=formatted;
    suggestCity(city);
    suggestNeighborhood(address.neighborhood||'');
    manualDeliveryAddressAtPin=formatted;
    manualDeliveryCityAtPin=city;
    status.textContent=city
      ? (address.neighborhood ? 'Endereço, bairro e cidade atualizados conforme o ponto selecionado.' : 'Endereço e cidade atualizados. Não foi possível identificar o bairro com segurança; selecione-o se necessário.')
      : 'O endereço foi localizado, mas a cidade não foi identificada entre as cidades atendidas. Confira os dados manualmente.';
    resetDeliveryRoute();
    updateNeighborhood();
  } catch(error) {
    if(!controller.signal.aborted&&request===manualPinAddressRequest&&session===manualPinSession) {
      status.textContent='Não foi possível identificar todos os dados deste ponto. Você pode corrigir o endereço, bairro e cidade manualmente.';
    }
  } finally {
    if(manualPinAddressController===controller)manualPinAddressController=null;
  }
}
function deliveryReady() {
  return deliveryMode === 'current' ? deliveryLocation !== null && !!document.getElementById('currentAddress').value.trim() :
    deliveryMode === 'other' && !!document.getElementById('custAddress').value.trim();
}
function selectPaymentDelivery() {
  updateConfirmState();
  if (document.getElementById('custPayment').value && !deliveryMode) document.getElementById('deliveryCurrent').click();
}
function selectDelivery(mode) {
  if (iosCheckout && mode === 'current' && !iosLocationExplained) { document.getElementById('iosLocationIntro').showModal(); return; }
  if (iosCheckout) iosRetryPending = false;
  const review = document.getElementById('locationVerified');
  if (review) { review.disabled = mode !== 'other' && !locationAutoFilledThisSession; review.checked = false; }
  manualDeliveryLocation=null;manualDeliveryAddressAtPin='';manualDeliveryCityAtPin='';manualPinSession++;manualPinAddressRequest++;if(manualPinAddressController)manualPinAddressController.abort();
  document.getElementById('deliveryPinPanel').hidden=true;document.getElementById('deliveryPinStatus').textContent='';
  document.getElementById('deliveryPinOpen').hidden=mode !== 'other';
  resetDeliveryRoute();
  document.getElementById('deliveryCity').value = '';
  document.getElementById('deliveryNeighborhood').value = '';
  document.getElementById('otherNeighborhood').value = '';
  document.getElementById('otherNeighborhoodLabel').hidden = true;
  setDeliveryFeeStatus('Identificando a região da entrega…');
  document.getElementById('deliveryCorrection').hidden = mode === 'current';
  const requestId = ++locationRequestId;
  stopLocationCapture();
  if (addressController) addressController.abort();
  document.getElementById('addressStatus').textContent = '';
  deliveryAddressParts = { street: '', neighborhood: '', city: '' };
  deliveryMode = mode;
  deliveryLocation = null;
  document.getElementById('deliveryCurrent').setAttribute('aria-pressed', String(mode === 'current'));
  document.getElementById('deliveryOther').setAttribute('aria-pressed', String(mode === 'other'));
  document.getElementById('locationPanel').hidden = mode !== 'current';
  document.getElementById('addressPanel').hidden = mode !== 'other';
  document.getElementById('locationMap').hidden = true;
  document.getElementById('locationRetry').hidden = true;
  document.getElementById('locationDeniedHelp').hidden = true;
  updateConfirmState();
  if (mode === 'other') {
    document.getElementById('custAddress').focus();
    return;
  }
  const status = document.getElementById('locationStatus');
  function fail(message) {
    if (requestId !== locationRequestId || deliveryMode !== 'current') return;
    status.textContent = message;
    document.getElementById('locationRetry').hidden = false;
    updateConfirmState();
  }
  if (!window.isSecureContext || !navigator.geolocation) {
    fail('Não foi possível acessar a localização. Abra o site em HTTPS ou escolha “Enviar para outro local” e digite o endereço.');
    return;
  }
  let best = null;
  let captureFinished = false;
  const targetAccuracy = 30;
  function finishCapture() {
    if (captureFinished || requestId !== locationRequestId || deliveryMode !== 'current') return;
    captureFinished = true;
    stopLocationCapture();
    if (!best) { fail('Não foi possível obter a localização. Tente novamente ou digite o endereço em “Enviar para outro local”.'); return; }
    deliveryLocation = best;
    fillLocationAddress(best, requestId);
    status.textContent = `Localização obtida · precisão aproximada de ${Math.round(best.accuracy)} metros. ` +
      (best.accuracy > 100 ? 'A precisão está baixa. Prefira “Enviar para outro local” se o ponto não corresponder à entrega.' : 'Confira o ponto no mapa enquanto buscamos o endereço automaticamente.');
    document.getElementById('locationRetry').hidden = false;
    updateConfirmState();
  }
  status.textContent = 'Buscando uma posição mais precisa por até 30 segundos. Permita localização precisa no celular e mantenha esta tela aberta.';
  locationWatch = navigator.geolocation.watchPosition(position => {
    if (requestId !== locationRequestId || deliveryMode !== 'current') return;
    const { latitude, longitude, accuracy } = position.coords;
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || !Number.isFinite(accuracy) || accuracy < 0 || Math.abs(latitude)>90 || Math.abs(longitude)>180) return;
    if (!best || accuracy < best.accuracy) {
      best = { latitude, longitude, accuracy };
      const map = document.getElementById('locationMap');
      map.href = `https://www.google.com/maps?q=${latitude},${longitude}`;
      map.hidden = false;
      status.textContent = `Melhor precisão até agora: ${Math.round(accuracy)} metros. Aguarde enquanto tentamos melhorar…`;
    }
    if (accuracy <= targetAccuracy) finishCapture();
  }, error => {
    if (requestId !== locationRequestId || deliveryMode !== 'current') return;
    if (error.code === 1) {
      captureFinished = true;
      stopLocationCapture();
      fail('Permissão de localização negada. Veja abaixo como liberar o acesso.');
      document.getElementById('locationDeniedHelp').hidden = false;
      if (iosCheckout) { iosRetryPending = true; saveIosDraft(); }
      requestAnimationFrame(() => {
        if (requestId !== locationRequestId || deliveryMode !== 'current') return;
        document.getElementById('locationStatus').scrollIntoView({behavior: 'smooth', block: 'start'});
      });
      setDeliveryFeeStatus('Localização não autorizada. Taxa de entrega não calculada.');
    } else if (best) finishCapture();
    else {stopLocationCapture();fail('Não foi possível obter sua localização. Tente novamente ou escolha “Enviar para outro local”.');}
  }, { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 });
  locationTimer = setTimeout(finishCapture, 30000);
}

// ---- Telefone e dados salvos do cliente ----
const contactStorageKey = 'casa-do-acai-bg.customer-contact';
const contactName = document.getElementById('custName');
const contactPhone = document.getElementById('custPhone');
const contactActions = document.getElementById('contactActions');
const saveContact = document.getElementById('saveContact');
const forgetContact = document.getElementById('forgetContact');
const contactStatus = document.getElementById('contactStatus');
const contactHelp = document.getElementById('contactHelp');

function normalizedCustomerPhone(value) {
  const phone = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(phone)) return '';
  const digits = phone.replace(/\D/g, '');
  if (phone.startsWith('+')) {
    return /^[1-9]\d{9,14}$/.test(digits) ? customerContactText(digits) : '';
  }
  if (/^\d{10,11}$/.test(digits)) return customerContactText('55' + digits);
  return /^55\d{10,11}$/.test(digits) ? customerContactText(digits) : '';
}

function customerContactText(phone) {
  const match = phone.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : '+' + phone;
}

function saveCustomerContact() {
  const name = contactName.value.trim();
  const phone = normalizedCustomerPhone(contactPhone.value);
  if (!name || !phone) return;
  try {
    localStorage.setItem(contactStorageKey, JSON.stringify({ name, phone }));
    contactActions.hidden = false;
    contactStatus.textContent = 'Nome e telefone salvos neste navegador.';
  } catch {
    contactStatus.textContent = 'Não foi possível salvar seus dados neste navegador.';
  }
}

function forgetCustomerContact() {
  try {
    localStorage.removeItem(contactStorageKey);
  } catch {
    contactStatus.textContent = 'Não foi possível excluir os dados salvos.';
    return;
  }
  contactActions.hidden = true;
  contactName.value = '';
  contactPhone.value = '';
  contactPhone.focus();
  contactStatus.textContent = 'Dados salvos excluídos.';
  updateConfirmState();
}

function initializeCustomerContact() {
  try {
    const saved = JSON.parse(localStorage.getItem(contactStorageKey));
    if (typeof saved?.name === 'string' && saved.name.trim() &&
        typeof saved.phone === 'string' && normalizedCustomerPhone(saved.phone)) {
      contactName.value = saved.name;
      contactPhone.value = saved.phone;
      contactActions.hidden = false;
    }
  } catch {
    // O checkout também funciona quando o armazenamento está indisponível.
  }
  contactPhone.addEventListener('input', updateConfirmState);
  contactPhone.addEventListener('blur', () => {
    const phone = normalizedCustomerPhone(contactPhone.value);
    if (phone) contactPhone.value = phone;
    updateConfirmState();
  });
  saveContact.addEventListener('click', saveCustomerContact);
  forgetContact.addEventListener('click', forgetCustomerContact);
}

// ---- Habilita/desabilita o botão de confirmar ----
function cashChange() {
  if (document.getElementById('custPayment').value !== 'Dinheiro') return {valid:true,needed:false};
  const value = document.getElementById('custChange').value.trim();
  if (!value) return {valid:true,needed:false};
  const localized = /^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(value);
  const decimal = /^\d+(?:\.\d{1,2})?$/.test(value);
  if (!localized && !decimal) return {valid:false,error:'Informe um valor válido, como 100,00.'};
  const amount = Number(localized ? value.replaceAll('.','').replace(',','.') : value);
  const cents = Math.round(amount*100), totalCents = Math.round(orderTotal()*100);
  if (!Number.isSafeInteger(cents) || cents < totalCents) return {valid:false,error:`O valor para troco deve ser pelo menos ${fmtBRL(orderTotal())}.`};
  return {valid:true,needed:true,amount:cents/100,change:(cents-totalCents)/100};
}
function updateConfirmState() {
  const hasItems = cartCount() > 0;
  const name = contactName.value.trim();
  const phone = normalizedCustomerPhone(contactPhone.value);
  saveContact.disabled = !name || !phone;
  contactHelp.textContent = contactPhone.value.trim() && !phone
    ? 'Digite um telefone válido. Ex.: (66) 99999-0000.'
    : '';
  const payment = document.getElementById('custPayment').value;
  const change = cashChange();
  document.getElementById('cashChangePanel').hidden = payment !== 'Dinheiro';
  document.getElementById('cashChangeError').textContent = change.valid ? '' : change.error;

  document.getElementById('cartTotal').textContent = fmtBRL(orderTotal());
  document.getElementById('cartDeliveryFee').textContent = deliveryFee()===null ? (isRouteCity(document.getElementById('deliveryCity').value) && deliveryRoute.status==='pending' ? 'Calculando…' : 'Não calculada') : deliveryFee()===0 ? 'GRÁTIS' : fmtBRL(deliveryFee());
  document.getElementById('cartConfirmBtn').disabled = !(hasItems && name && phone && payment && locationConfirmationReady());
}

// ---- Barra flutuante ----
function renderCartBar() {
  const count = cartCount();
  const bar = document.getElementById('cartBar');
  document.getElementById('cartBarCount').textContent = count;
  document.getElementById('cartBarTotal').textContent = fmtBRL(orderTotal());
  bar.classList.toggle('visible', count > 0);
}

function renderAll() {
  renderCartItems();
  renderCartBar();
  updateConfirmState();
}

// ---- Abrir / fechar painel ----
function openCart() {
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.body.style.overflow = '';
}

// ---- Monta a mensagem agrupada por categoria e abre o WhatsApp ----
let lastOrderSnapshot = null;
let lastOrderCode = null;
function confirmOrder() {
  if (!cart.length) return;
  const name = contactName.value.trim();
  const phone = normalizedCustomerPhone(contactPhone.value);
  const payment = document.getElementById('custPayment').value;
  const note = document.getElementById('custNote').value.trim();
  const change = cashChange();
  if (!name || !phone || !payment || !locationConfirmationReady()) return;
  const fee = deliveryFee();
  saveCustomerContact();
  let msg = `Cliente: ${name}\nContato: ${phone}\n`;
  msg += '\n*PRODUTOS*\n';
  cart.forEach(item => {
    const label = item.category === 'Marmitas' ? item.label.replace(' (750ml)', '') : item.label;
    msg += `\n*${item.qty}x ${label} — ${fmtBRL(item.price * item.qty)}*\n`;
    (item.removed || []).forEach(name => { msg += `*Sem ${name}*\n`; });
    if (item.extras.length) {
      msg += item.qty > 1 ? 'Adicionais em cada unidade:\n' : 'Adicionais:\n';
      item.extras.forEach(a => { msg += `  + ${a.name} · ${fmtBRL(a.price)}\n`; });
    }
  });
  msg += `\nProdutos: ${fmtBRL(cartTotal())}\n`;
  msg += `Taxa de entrega: ${fee === null ? 'Não calculada' : fee === 0 ? 'GRÁTIS' : fmtBRL(fee)}\n`;
  msg += fee === null ? `*TOTAL: ${fmtBRL(cartTotal())} + taxa de entrega não calculada*\n` : `*TOTAL: ${fmtBRL(orderTotal())}*\n`;
  msg += `\nForma de pagamento: ${payment}\n`;
  if (payment === 'Dinheiro') msg += !change.valid ? 'Troco: Não calculado\n' : change.needed ? `Troco para: ${fmtBRL(change.amount)}\nTroco: ${fmtBRL(change.change)}\n` : 'Troco: Não precisa\n';
  if (note) msg += `Observação: ${note}\n`;
  msg += "\n📍 *LOCAL DE ENTREGA*\n";
  if (deliveryMode === 'current') {
    msg += `Endereço: ${deliveryAddressForMessage(document.getElementById('currentAddress').value.trim()) || 'Não informado'}\n`;
    msg += deliveryLocation ? `Localização: https://www.google.com/maps?q=${deliveryLocation.latitude},${deliveryLocation.longitude}` : 'Localização: Não informada';
  } else {
    msg += `Endereço: ${deliveryAddressForMessage(document.getElementById('custAddress').value.trim()) || 'Não informado'}`;
    const complement = document.getElementById('custComplement').value.trim();
    if (complement) msg += `\nComplemento: ${complement}`;
    if(manualDeliveryLocation)msg += `\nLocalização: https://www.google.com/maps?q=${manualDeliveryLocation.latitude},${manualDeliveryLocation.longitude}`;
  }

  if (selectedNeighborhood()) msg += `\nBairro: ${selectedNeighborhood()}`;
  const city = document.getElementById('deliveryCity').value;
  if (city !== 'Barra do Garças') msg += `\nCidade: ${city || 'Não informada'}`;
  const snapshot = msg;
  if (snapshot !== lastOrderSnapshot) {
    const random = window.crypto.randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase();
    lastOrderCode = `BG-${random}`;
    lastOrderSnapshot = snapshot;
  }
  msg = `*Casa do Açaí BG*\nPedido: ${lastOrderCode}\n\n` + msg;
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  repeatSave(lastOrderCode);
  if (iosCheckout) { try { sessionStorage.removeItem(iosDraftKey); } catch(e) {} }
  window.open(url, '_blank');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCart();
});

// ---- Inicialização ----
initializeCustomerContact();
buildNeighborhoodOptions();
buildMarmitas();
buildCopos();
buildCasa();
ITEMS.forEach((_, i) => updateDraft(i));
renderAll();

function deliveryAddressForMessage(value) {
  const parts = value.split(' - ').map(part => part.trim());
  if (document.getElementById('deliveryCity').value === 'Barra do Garças' && normalizeNeighborhood(parts.at(-1) || '') === normalizeNeighborhood('Barra do Garças')) parts.pop();
  return parts.join(' - ');
}


 // ---- Peça novamente: somente produtos, neste navegador ----
const repeatKey = 'casa-acai-order-history-v1';
function repeatRead(){
  try { const v=JSON.parse(localStorage.getItem(repeatKey)||'[]'); const latest=Array.isArray(v)?v.filter(o=>o&&Array.isArray(o.items)&&typeof o.code==='string').slice(0,1):[]; if(Array.isArray(v)&&v.length>1){try{localStorage.setItem(repeatKey,JSON.stringify(latest));}catch(e){}} return latest; } catch(e){return [];}
}
function repeatResolve(saved){
  if(!saved || !Number.isSafeInteger(saved.qty)||saved.qty<1||!Array.isArray(saved.extras)||!Array.isArray(saved.removed))return null;
  const i=ITEMS.findIndex(p=>p.label===saved.label&&p.category===saved.category);
  if(i<0)return null;
  const p=ITEMS[i], names=[...new Set(saved.extras)], extras=ADICIONAIS.filter(a=>names.includes(a.name)).map(a=>({...a,qty:1}));
  const removed=p.ingredients.filter(n=>saved.removed.includes(n));
  if(extras.length!==names.length||removed.length!==new Set(saved.removed).size)return null;
  return {...p,key:JSON.stringify([i,extras,removed]),extras,removed,basePrice:p.price,price:p.price+extras.reduce((sum,a)=>sum+a.price,0),qty:saved.qty};
}
function repeatSave(code){
  try{
    const items=cart.map(p=>({label:p.label,category:p.category,qty:p.qty,extras:p.extras.map(a=>a.name),removed:[...p.removed]}));
    localStorage.setItem(repeatKey,JSON.stringify([{code,date:new Date().toISOString(),items}]));
    repeatRender();
  }catch(e){}
}
function repeatRender(){
  let section=document.getElementById('repeatOrders');
  if(!section){
    section=document.createElement('section');section.id='repeatOrders';section.className='menu-section';section.hidden=true;
    document.getElementById('marmitas').before(section);
    const style=document.createElement('style');style.textContent='#repeatOrders[hidden]{display:none!important}#repeatOrders .repeat-card{border:1px solid #8054a0;border-radius:16px;padding:16px;margin:12px 0}#repeatOrders .repeat-item{display:flex;gap:12px;align-items:center;margin:12px 0}#repeatOrders .repeat-item img{width:76px;height:76px;object-fit:cover;border-radius:10px}#repeatOrders .repeat-item p{margin:3px 0;font-size:.9rem}#repeatOrders .repeat-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}#repeatOrders button{cursor:pointer}#repeatOrders .repeat-remove{background:transparent;color:inherit;border:1px solid currentColor;border-radius:10px;padding:8px 12px}#repeatOrders .repeat-total{font-weight:800}';document.head.append(style);
  }
  const history=repeatRead();
  section.replaceChildren();section.hidden=!history.length;if(!history.length)return;
  const make=(tag,txt,cls)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;return el;};
  const wrap=make('div','','wrap');section.append(wrap);
  wrap.append(make('h2','Peça novamente'),make('p','Que tal repetir seu último pedido?'));
  function card(order){
    const box=make('div','','repeat-card');box.append(make('p','Seu último pedido'));
    const date=new Date(order.date);if(!isNaN(date))box.append(make('small',date.toLocaleDateString('pt-BR')));
    const resolved=order.items.map(repeatResolve), valid=resolved.length>0&&resolved.every(Boolean);
    order.items.forEach((saved,j)=>{
      if(!saved)return;
      const p=resolved[j], row=make('div','','repeat-item'), info=make('div');
      if(p){const product=[...MARMITAS,...COPOS,CASA].find(x=>p.label.replace(/ \(\d+ml\)$/,'')===x.name);if(product?.image){const img=make('img');img.src=product.image;img.alt='';img.loading='lazy';row.append(img);}}
      info.append(make('b',String(saved.qty)+'x '+String(saved.label)));
      if(p){p.removed.forEach(n=>info.append(make('p','Sem '+n)));p.extras.forEach(a=>info.append(make('p','+ '+a.name)));}else info.append(make('p','Produto ou personalização indisponível.'));
      row.append(info);box.append(row);
    });
    if(valid)box.append(make('p',fmtBRL(resolved.reduce((sum,p)=>sum+p.price*p.qty,0))+' · sem entrega','repeat-total'));
    const actions=make('div','','repeat-actions'), again=make('button','Pedir novamente','btn-primary');again.type='button';again.disabled=!valid;
    again.onclick=()=>{if(window.isCollectionOpen&&!window.isCollectionOpen()){window.refreshCollectionHours();return;}const items=order.items.map(repeatResolve);if(!items.length||!items.every(Boolean))return;items.forEach(p=>{const existing=cart.find(x=>x.key===p.key);if(existing)existing.qty+=p.qty;else cart.push({...p,id:nextCartId++});});renderAll();};
    const remove=make('button','Excluir pedido','repeat-remove');remove.type='button';remove.onclick=()=>{if(!window.confirm('Excluir este pedido salvo?'))return;try{localStorage.removeItem(repeatKey);repeatRender();}catch(e){window.alert('Não foi possível excluir o pedido.');}};
    actions.append(again,remove);box.append(actions);return box;
  }
  wrap.append(card(history[0]));
}
repeatRender();

// Recuperação de localização exclusiva do iOS; rascunho temporário nesta aba.
function saveIosDraft(){
 if(!iosCheckout || !iosRetryPending || !cart.length)return;
 try{
 const fields={};for(const id of ['custName','custPhone','custPayment','custNote','currentAddress','custAddress','custComplement','deliveryCity','deliveryNeighborhood','otherNeighborhood']){const el=document.getElementById(id);if(el)fields[id]=el.value;}
 sessionStorage.setItem(iosDraftKey,JSON.stringify({at:Date.now(),fields,items:cart.map(p=>({label:p.label,category:p.category,qty:p.qty,extras:p.extras.map(a=>a.name),removed:[...p.removed]}))}));
 }catch(e){}
}
if(iosCheckout){
 const intro=document.getElementById('iosLocationIntro');
 document.getElementById('iosLocationAllow').onclick=()=>{iosLocationExplained=true;intro.close();selectDelivery('current');};
 document.getElementById('iosLocationCancel').onclick=()=>intro.close();
 document.getElementById('iosLocationReload').hidden=false;
 document.getElementById('iosLocationReload').onclick=()=>{saveIosDraft();location.reload();};
 let left=false,lastRetry=0;
 function resumeIosLocation(){if(!left||!iosRetryPending||deliveryMode!=='current'||document.hidden||Date.now()-lastRetry<1500)return;left=false;lastRetry=Date.now();selectDelivery('current');}
 window.addEventListener('blur',()=>{if(iosRetryPending){left=true;saveIosDraft();}});
 window.addEventListener('focus',resumeIosLocation);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(iosRetryPending){left=true;saveIosDraft();}}else resumeIosLocation();});
 window.addEventListener('pagehide',saveIosDraft);
 document.addEventListener('input',saveIosDraft);document.addEventListener('change',saveIosDraft);
 try{
 const raw=sessionStorage.getItem(iosDraftKey);sessionStorage.removeItem(iosDraftKey);
 if(raw){const draft=JSON.parse(raw);if(Date.now()-draft.at<30*60*1000 && Array.isArray(draft.items)){
 const items=draft.items.map(repeatResolve);if(items.length&&items.every(Boolean)){
 items.forEach(p=>cart.push({...p,id:nextCartId++}));
 for(const [id,value] of Object.entries(draft.fields||{})){const el=document.getElementById(id);if(el)el.value=value;}
 iosLocationExplained=true;renderAll();openCart();selectDelivery('current');
 }
 }}
 }catch(e){}
}
