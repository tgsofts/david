const STORAGE_KEY = 'david_pos_v1';

let db = {
  families: [
    { id: 'f1', name: 'Drinks', buyPrice: 1.0, sellPrice: 2.5, discount: 10 },
    { id: 'f2', name: 'Bakery', buyPrice: 1.5, sellPrice: 4.0, discount: 0 },
    { id: 'f3', name: 'Snacks', buyPrice: 0.8, sellPrice: 2.0, discount: 5 }
  ],
  products: [
    { barcode: '101', name: 'Cola Can', familyId: 'f1', buyPrice: 1.0, sellPrice: 2.5 },
    { barcode: '102', name: 'Croissant', familyId: 'f2', buyPrice: 1.5, sellPrice: 4.0 },
    { barcode: '103', name: 'Potato Chips', familyId: 'f3', buyPrice: 0.8, sellPrice: 2.0 }
  ],
  salesHistory: []
};

function loadDB() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { db = JSON.parse(saved); } catch (e) {}
  } else {
    saveDB();
  }
}

function saveDB() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function exportJSON() {
  playSound('tap');
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `david_pos_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function importJSON(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.families && data.products) {
        db = data;
        saveDB();
        renderFamiliesQuick();
        renderCart();
        playSound('cash');
        showToast('JSON Imported');
      }
    } catch {
      alert('Invalid JSON');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}
