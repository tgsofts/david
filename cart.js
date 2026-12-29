let cart = [];
let showCostInfo = false;
const smartInput = document.getElementById('smartInput');

smartInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleSmartInput();
  }
});

function pressKey(ch) {
  playSound('tap');
  smartInput.value += ch;
  smartInput.focus();
}

function clearInput() {
  playSound('tap');
  smartInput.value = '';
  smartInput.focus();
}

function handleSmartInput() {
  const raw = smartInput.value.trim();
  if (!raw) return;

  if (raw.startsWith('*')) {
    const mult = parseFloat(raw.slice(1));
    if (!isNaN(mult) && mult > 0 && cart.length > 0) {
      playSound('beep');
      const last = cart[cart.length - 1];
      last.qty = Math.max(1, Math.round(last.qty * mult));
      renderCart();
      showToast(`${last.name} x${last.qty}`);
    }
    smartInput.value = '';
    smartInput.focus();
    return;
  }

  const product = db.products.find(p => p.barcode === raw);
  if (product) {
    addProductToCart(product);
    smartInput.value = '';
    smartInput.focus();
    return;
  }

  const amount = parseFloat(raw);
  if (!isNaN(amount) && amount > 0) {
    playSound('beep');
    cart.push({
      id: 'rand_' + Date.now() + Math.random(),
      name: translations[currentLang].randomProduct,
      isRandom: true,
      buyPrice: 0,
      unitPrice: amount,
      discount: 0,
      qty: 1
    });
    renderCart();
    smartInput.value = '';
    smartInput.focus();
  }
}

function addProductToCart(product) {
  playSound('beep');
  const family = db.families.find(f => f.id === product.familyId);
  const discount = family ? Number(family.discount || 0) : 0;
  const finalPrice = product.sellPrice * (1 - discount / 100);

  const existing = cart.find(item => !item.isRandom && item.barcode === product.barcode);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.barcode,
      barcode: product.barcode,
      name: product.name,
      isRandom: false,
      buyPrice: Number(product.buyPrice || 0),
      unitPrice: finalPrice,
      discount,
      qty: 1
    });
  }
  renderCart();
}

function updateQty(index, delta) {
  playSound('tap');
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  renderCart();
}

function clearCart() {
  playSound('tap');
  cart = [];
  renderCart();
}

function toggleCostInfo() {
  playSound('tap');
  showCostInfo = !showCostInfo;
  renderCostInfo();
}

function renderCostInfo() {
  const el = document.getElementById('costInfoText');
  if (!showCostInfo) {
    el.textContent = '---';
    return;
  }
  const totalCost = cart.reduce((s, i) => s + (i.buyPrice || 0) * i.qty, 0);
  const totalSell = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const profit = totalSell - totalCost;
  const t = translations[currentLang];
  el.textContent = `${t.costPrefix}: $${totalCost.toFixed(2)} | ${t.profitPrefix}: $${profit.toFixed(2)}`;
}

function renderCart() {
  const list = document.getElementById('cartList');
  list.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    list.innerHTML = `<div style="text-align:center;color:var(--text-muted);margin-top:40px;font-size:18px;">${translations[currentLang].emptyCart}</div>`;
  }

  cart.forEach((item, idx) => {
    const lineTotal = item.unitPrice * item.qty;
    total += lineTotal;
    const name = item.isRandom ? translations[currentLang].randomProduct : item.name;
    const badge = item.discount > 0 ? `<span class="badge-discount">-${item.discount}% ${translations[currentLang].off}</span>` : '';

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div>
        <div class="cart-item-name">${name} ${badge}</div>
        <div class="cart-item-sub">$${item.unitPrice.toFixed(2)}${item.barcode ? ' • #' + item.barcode : ''}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
      </div>
      <div class="cart-item-total">$${lineTotal.toFixed(2)}</div>`;
    list.appendChild(row);
  });

  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
  renderCostInfo();
}

function checkout() {
  if (cart.length === 0) return;
  playSound('cash');
  const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const cost = cart.reduce((s, i) => s + (i.buyPrice || 0) * i.qty, 0);
  db.salesHistory.push({ id: 'sale_' + Date.now(), date: new Date().toISOString(), total, cost, items: cart });
  saveDB();
  cart = [];
  renderCart();
  showToast(translations[currentLang].saleCompleted);
  smartInput.focus();
}
