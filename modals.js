function renderFamiliesQuick() {
  const grid = document.getElementById('familiesQuickGrid');
  grid.innerHTML = '';
  db.families.forEach(fam => {
    const card = document.createElement('div');
    card.className = 'family-card';
    card.innerHTML = `<div class="family-card-name">${fam.name}</div><div class="family-card-meta">${formatMoney(fam.sellPrice)}</div>`;
    card.onclick = () => openFamilyPicker(fam);
    grid.appendChild(card);
  });
}

function openFamilyPicker(fam) {
  playSound('tap');
  document.getElementById('pickerTitle').textContent = `${fam.name} (-${fam.discount || 0}%)`;
  const body = document.getElementById('pickerBody');
  body.innerHTML = '';

  const price = fam.sellPrice * (1 - (fam.discount || 0) / 100);
  const quickBtn = document.createElement('button');
  quickBtn.className = 'btn btn-success';
  quickBtn.style.justifyContent = 'center';
  quickBtn.textContent = `+ ${fam.name} (${formatMoney(price)})`;
  quickBtn.onclick = () => {
    playSound('beep');
    cart.unshift({
      id: 'fam_' + Date.now(),
      name: fam.name,
      isRandom: false,
      buyPrice: Number(fam.buyPrice || 0),
      unitPrice: price,
      discount: Number(fam.discount || 0),
      qty: 1
    });
    renderCart(true);
    closeModal('familyPickerModal');
  };
  body.appendChild(quickBtn);

  const prods = db.products.filter(p => p.familyId === fam.id);
  if (prods.length) {
    const list = document.createElement('div');
    list.style.display = 'grid';
    list.style.gridTemplateColumns = 'repeat(auto-fill, minmax(140px, 1fr))';
    list.style.gap = '10px';
    prods.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-outline';
      btn.style.flexDirection = 'column';
      btn.innerHTML = `<strong>${p.name}</strong><span>${formatMoney(p.sellPrice)}</span>`;
      btn.onclick = () => { addProductToCart(p); closeModal('familyPickerModal'); };
      list.appendChild(btn);
    });
    body.appendChild(list);
  }
  openModal('familyPickerModal');
}

function openModal(id) {
  playSound('tap');
  if (id === 'familiesModal') renderFamiliesTable();
  if (id === 'productsModal') { populateFamilySelect(); renderProductsTable(); }
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  smartInput.focus();
}

function saveFamily(e) {
  e.preventDefault();
  const id = document.getElementById('famId').value;
  const fam = {
    id: id || 'fam_' + Date.now(),
    name: document.getElementById('famName').value.trim(),
    buyPrice: parseFloat(document.getElementById('famBuy').value),
    sellPrice: parseFloat(document.getElementById('famSell').value),
    discount: parseFloat(document.getElementById('famDiscount').value) || 0
  };
  const idx = db.families.findIndex(f => f.id === id);
  if (idx !== -1) db.families[idx] = fam; else db.families.push(fam);
  saveDB();
  document.getElementById('familyForm').reset();
  document.getElementById('famId').value = '';
  renderFamiliesTable();
  renderFamiliesQuick();
}

function editFamily(id) {
  const f = db.families.find(x => x.id === id);
  if (!f) return;
  document.getElementById('famId').value = f.id;
  document.getElementById('famName').value = f.name;
  document.getElementById('famBuy').value = f.buyPrice;
  document.getElementById('famSell').value = f.sellPrice;
  document.getElementById('famDiscount').value = f.discount;
}

function deleteFamily(id) {
  db.families = db.families.filter(f => f.id !== id);
  saveDB();
  renderFamiliesTable();
  renderFamiliesQuick();
}

function renderFamiliesTable() {
  const t = translations[currentLang];
  const tbody = document.getElementById('familiesTableBody');
  tbody.innerHTML = db.families.map(f => `
    <tr>
      <td><strong>${f.name}</strong></td>
      <td>${formatMoney(f.buyPrice)}</td>
      <td>${formatMoney(f.sellPrice)}</td>
      <td>${f.discount}%</td>
      <td>
        <button class="btn btn-outline" onclick="editFamily('${f.id}')">${t.editBtn}</button>
        <button class="btn btn-danger" onclick="deleteFamily('${f.id}')">${t.delBtn}</button>
      </td>
    </tr>`).join('');
}

function populateFamilySelect() {
  const sel = document.getElementById('prodFamily');
  sel.innerHTML = `<option value="">${translations[currentLang].noneOption}</option>` +
    db.families.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
}

function autofillFromFamily() {
  const f = db.families.find(x => x.id === document.getElementById('prodFamily').value);
  if (f) {
    document.getElementById('prodBuy').value = f.buyPrice;
    document.getElementById('prodSell').value = f.sellPrice;
  }
}

function saveProduct(e) {
  e.preventDefault();
  const orig = document.getElementById('prodEditOriginalBarcode').value;
  const prod = {
    barcode: document.getElementById('prodBarcode').value.trim(),
    name: document.getElementById('prodName').value.trim(),
    familyId: document.getElementById('prodFamily').value,
    buyPrice: parseFloat(document.getElementById('prodBuy').value),
    sellPrice: parseFloat(document.getElementById('prodSell').value)
  };
  const idx = db.products.findIndex(p => p.barcode === (orig || prod.barcode));
  if (idx !== -1) db.products[idx] = prod; else db.products.push(prod);
  saveDB();
  document.getElementById('productForm').reset();
  document.getElementById('prodEditOriginalBarcode').value = '';
  renderProductsTable();
}

function editProduct(barcode) {
  const p = db.products.find(x => x.barcode === barcode);
  if (!p) return;
  document.getElementById('prodEditOriginalBarcode').value = p.barcode;
  document.getElementById('prodBarcode').value = p.barcode;
  document.getElementById('prodName').value = p.name;
  document.getElementById('prodFamily').value = p.familyId || '';
  document.getElementById('prodBuy').value = p.buyPrice;
  document.getElementById('prodSell').value = p.sellPrice;
}

function deleteProduct(barcode) {
  db.products = db.products.filter(p => p.barcode !== barcode);
  saveDB();
  renderProductsTable();
}

function renderProductsTable() {
  const t = translations[currentLang];
  const tbody = document.getElementById('productsTableBody');
  tbody.innerHTML = db.products.map(p => {
    const fam = db.families.find(f => f.id === p.familyId);
    return `
      <tr>
        <td><code>${p.barcode}</code></td>
        <td><strong>${p.name}</strong></td>
        <td>${fam ? fam.name : '-'}</td>
        <td>${formatMoney(p.buyPrice)}</td>
        <td>${formatMoney(p.sellPrice)}</td>
        <td>
          <button class="btn btn-outline" onclick="editProduct('${p.barcode}')">${t.editBtn}</button>
          <button class="btn btn-danger" onclick="deleteProduct('${p.barcode}')">${t.delBtn}</button>
        </td>
      </tr>`;
  }).join('');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

loadDB();
setCurrency(currentCurrency);
setLang(currentLang);
