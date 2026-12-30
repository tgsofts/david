let cart = [];
let showCostInfo = false;
const smartInput = document.getElementById('smartInput');

smartInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleSmartInput();
  }
});

document.addEventListener('keydown', (e) => {
  const receiptModal = document.getElementById('receiptModal');
  if (receiptModal && receiptModal.classList.contains('open')) {
    if (e.key === 'Escape' || e.key === 'Enter') {
      e.preventDefault();
      closeModal('receiptModal');
    }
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
      const latest = cart[0];
      latest.qty = Math.max(1, Math.round(latest.qty * mult));
      renderCart(true);
      showToast(`${latest.name} x${latest.qty}`);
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

  addAsRandomPrice();
}

function addAsRandomPrice() {
  const raw = smartInput.value.trim().replace(/^\*/, '');
  const amount = parseFloat(raw);
  if (!isNaN(amount) && amount > 0) {
    playSound('beep');
    cart.unshift({
      id: 'rand_' + Date.now() + Math.random(),
      name: translations[currentLang].randomProduct,
      isRandom: true,
      buyPrice: 0,
      unitPrice: amount,
      discount: 0,
      qty: 1
    });
    renderCart(true);
  }
  smartInput.value = '';
  smartInput.focus();
}

function addProductToCart(product) {
  playSound('beep');
  const family = db.families.find(f => f.id === product.familyId);
  const discount = family ? Number(family.discount || 0) : 0;
  const finalPrice = product.sellPrice * (1 - discount / 100);

  const existingIdx = cart.findIndex(item => !item.isRandom && item.barcode === product.barcode);
  if (existingIdx !== -1) {
    const item = cart.splice(existingIdx, 1)[0];
    item.qty += 1;
    cart.unshift(item);
  } else {
    cart.unshift({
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
  renderCart(true);
}

function updateQty(index, delta) {
  playSound('tap');
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  renderCart(false);
}

function clearCart() {
  playSound('tap');
  cart = [];
  renderCart(false);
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
  el.textContent = `${t.costPrefix}: ${formatMoney(totalCost)} | ${t.profitPrefix}: ${formatMoney(profit)}`;
}

function renderCart(highlightFirst = false) {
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
    if (idx === 0 && highlightFirst) {
      row.style.borderColor = 'var(--success)';
      row.style.background = '#eefbf4';
    }
    row.innerHTML = `
      <div>
        <div class="cart-item-name">${name} ${badge}</div>
        <div class="cart-item-sub">${formatMoney(item.unitPrice)}${item.barcode ? ' • #' + item.barcode : ''}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
      </div>
      <div class="cart-item-total">${formatMoney(lineTotal)}</div>`;
    list.appendChild(row);
  });

  document.getElementById('cartTotal').textContent = formatMoney(total);
  renderCostInfo();
}

function openReceiptModal(sale) {
  const t = translations[currentLang];
  const dateStr = new Date(sale.date).toLocaleString();
  const receiptNum = sale.id.replace('sale_', '').slice(-6);

  const itemsHtml = sale.items.map(item => {
    const name = item.isRandom ? t.randomProduct : item.name;
    const lineTotal = formatMoney(item.unitPrice * item.qty);
    return `
      <div class="receipt-row">
        <span>${name} &times; ${item.qty}</span>
        <strong>${lineTotal}</strong>
      </div>`;
  }).join('');

  document.getElementById('receiptPrintArea').innerHTML = `
    <div class="receipt-header">
      <div class="receipt-brand">david POS</div>
      <div class="receipt-meta">${t.receiptNo}: #${receiptNum}</div>
      <div class="receipt-meta">${t.receiptDate}: ${dateStr}</div>
    </div>
    <div class="receipt-divider"></div>
    <div class="receipt-items">${itemsHtml}</div>
    <div class="receipt-divider"></div>
    <div class="receipt-total-row">
      <span>${t.receiptTotal}</span>
      <span>${formatMoney(sale.total)}</span>
    </div>
    <div class="receipt-footer">${t.receiptThanks}</div>
  `;

  document.getElementById('receiptModal').classList.add('open');
}

function checkout() {
  if (cart.length === 0) return;
  playSound('cash');
  const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const cost = cart.reduce((s, i) => s + (i.buyPrice || 0) * i.qty, 0);
  const saleRecord = {
    id: 'sale_' + Date.now(),
    date: new Date().toISOString(),
    total,
    cost,
    items: [...cart]
  };
  db.salesHistory.push(saleRecord);
  saveDB();
  cart = [];
  renderCart(false);
  openReceiptModal(saleRecord);
}
