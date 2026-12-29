const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === 'tap') {
    osc.frequency.setValueAtTime(540, now);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.05);
  } else if (type === 'beep') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.setValueAtTime(1174, now + 0.06);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.start(now);
    osc.stop(now + 0.16);
  } else if (type === 'cash') {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.connect(g);
      g.connect(audioCtx.destination);
      o.frequency.setValueAtTime(freq, now + i * 0.06);
      g.gain.setValueAtTime(0.11, now + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.22);
      o.start(now + i * 0.06);
      o.stop(now + i * 0.06 + 0.22);
    });
  }
}

const translations = {
  en: {
    manageFamilies: "Product Families", manageProducts: "Products",
    exportJson: "Export JSON", importJson: "Import JSON",
    inputPlaceholder: "Barcode, price, or *3...", add: "Add",
    quickFamilies: "Product Families", currentSale: "Current Sale",
    clearCart: "Clear", finalPrice: "Final Price", payNow: "Complete Sale",
    howMuchCostsMe: "How much does this cost me?",
    costPrefix: "Cost", profitPrefix: "Margin",
    familyName: "Family Name", buyPrice: "Buy Price", sellPrice: "Sell Price",
    discountPct: "Discount %", save: "Save",
    barcode: "Barcode", productName: "Product Name",
    randomProduct: "General Item", saleCompleted: "Sale completed!",
    emptyCart: "Cart is empty", off: "OFF"
  },
  hi: {
    manageFamilies: "उत्पाद श्रेणियाँ", manageProducts: "उत्पाद",
    exportJson: "JSON निर्यात", importJson: "JSON आयात",
    inputPlaceholder: "बारकोड, कीमत या *3...", add: "जोड़ें",
    quickFamilies: "उत्पाद श्रेणियाँ", currentSale: "वर्तमान बिक्री",
    clearCart: "साफ़ करें", finalPrice: "अंतिम मूल्य", payNow: "बिक्री पूरी करें",
    howMuchCostsMe: "यह मुझे कितने का पड़ता है?",
    costPrefix: "लागत", profitPrefix: "मार्जिन",
    familyName: "श्रेणी", buyPrice: "खरीद मूल्य", sellPrice: "बिक्री मूल्य",
    discountPct: "छूट %", save: "सहेजें",
    barcode: "बारकोड", productName: "उत्पाद",
    randomProduct: "सामान्य वस्तु", saleCompleted: "बिक्री सफल!",
    emptyCart: "कार्ट खाली है", off: "छूट"
  },
  zh: {
    manageFamilies: "商品分类", manageProducts: "商品管理",
    exportJson: "导出 JSON", importJson: "导入 JSON",
    inputPlaceholder: "条码、金额或 *3...", add: "添加",
    quickFamilies: "商品分类", currentSale: "当前订单",
    clearCart: "清空", finalPrice: "最终价格", payNow: "完成结账",
    howMuchCostsMe: "这批货成本是多少？",
    costPrefix: "成本", profitPrefix: "利润",
    familyName: "分类", buyPrice: "进货价", sellPrice: "销售价",
    discountPct: "折扣 %", save: "保存",
    barcode: "条形码", productName: "商品名称",
    randomProduct: "通用商品", saleCompleted: "结账成功！",
    emptyCart: "购物车为空", off: "折"
  }
};

let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  playSound('tap');
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (translations[lang][k]) el.textContent = translations[lang][k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.dataset.i18nPlaceholder;
    if (translations[lang][k]) el.placeholder = translations[lang][k];
  });
  renderCart();
  renderFamiliesQuick();
}
