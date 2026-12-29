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
    helpBtn: "Help", priceBtn: "💵 Price", helpTitle: "How to use david POS",
    inputPlaceholder: "Barcode, price, or *3...", add: "Add",
    quickFamilies: "Product Families", currentSale: "Current Sale",
    clearCart: "Clear", finalPrice: "Final Price", payNow: "Complete Sale",
    howMuchCostsMe: "How much does this cost me?",
    costPrefix: "Cost", profitPrefix: "Margin",
    familyName: "Family Name", buyPrice: "Buy Price", sellPrice: "Sell Price",
    discountPct: "Discount %", save: "Save",
    barcode: "Barcode", productName: "Product Name",
    randomProduct: "General Item", saleCompleted: "Sale completed!",
    emptyCart: "Cart is empty", off: "OFF",
    helpHtml: `
      <p><strong>1. Scan or Type Barcode:</strong> Enter a barcode (e.g. <code>101</code>) and press <strong>Add / Enter</strong>.</p>
      <p><strong>2. Quick Price (General Item):</strong> Type any price and press <strong>Enter</strong> (or click <strong>💵 Price</strong> to force a price even if a barcode matches).</p>
      <p><strong>3. Multiply Latest Item:</strong> Type <code>*3</code> and press <strong>Enter</strong> to set the quantity of the top item to 3.</p>
      <p><strong>4. Backup & Offline:</strong> All data stays on your device. Use <strong>Export JSON</strong> to save a backup anytime.</p>
    `
  },
  hi: {
    manageFamilies: "उत्पाद श्रेणियाँ", manageProducts: "उत्पाद",
    exportJson: "JSON निर्यात", importJson: "JSON आयात",
    helpBtn: "मदद", priceBtn: "💵 कीमत", helpTitle: "david POS का उपयोग कैसे करें",
    inputPlaceholder: "बारकोड, कीमत या *3...", add: "जोड़ें",
    quickFamilies: "उत्पाद श्रेणियाँ", currentSale: "वर्तमान बिक्री",
    clearCart: "साफ़ करें", finalPrice: "अंतिम मूल्य", payNow: "बिक्री पूरी करें",
    howMuchCostsMe: "यह मुझे कितने का पड़ता है?",
    costPrefix: "लागत", profitPrefix: "मार्जिन",
    familyName: "श्रेणी", buyPrice: "खरीद मूल्य", sellPrice: "बिक्री मूल्य",
    discountPct: "छूट %", save: "सहेजें",
    barcode: "बारकोड", productName: "उत्पाद",
    randomProduct: "सामान्य वस्तु", saleCompleted: "बिक्री सफल!",
    emptyCart: "कार्ट खाली है", off: "छूट",
    helpHtml: `
      <p><strong>1. बारकोड स्कैन करें:</strong> बारकोड लिखें (जैसे <code>101</code>) और <strong>Add</strong> दबाएं।</p>
      <p><strong>2. सामान्य कीमत:</strong> कोई भी कीमत लिखें और <strong>💵 Price</strong> या <strong>Enter</strong> दबाएं।</p>
      <p><strong>3. मात्रा बढ़ाएं:</strong> सबसे ऊपर वाले उत्पाद को 3 से गुणा करने के लिए <code>*3</code> लिखें।</p>
      <p><strong>4. बैकअप:</strong> सारा डेटा आपके कंप्यूटर पर सुरक्षित रहता है। <strong>Export JSON</strong> से बैकअप लें।</p>
    `
  },
  zh: {
    manageFamilies: "商品分类", manageProducts: "商品管理",
    exportJson: "导出 JSON", importJson: "导入 JSON",
    helpBtn: "帮助", priceBtn: "💵 金额", helpTitle: "david POS 使用说明",
    inputPlaceholder: "条码、金额或 *3...", add: "添加",
    quickFamilies: "商品分类", currentSale: "当前订单",
    clearCart: "清空", finalPrice: "最终价格", payNow: "完成结账",
    howMuchCostsMe: "这批货成本是多少？",
    costPrefix: "成本", profitPrefix: "利润",
    familyName: "分类", buyPrice: "进货价", sellPrice: "销售价",
    discountPct: "折扣 %", save: "保存",
    barcode: "条形码", productName: "商品名称",
    randomProduct: "通用商品", saleCompleted: "结账成功！",
    emptyCart: "购物车为空", off: "折",
    helpHtml: `
      <p><strong>1. 扫描或输入条码：</strong>输入商品条码（如 <code>101</code>）并按 <strong>添加 / Enter</strong>。</p>
      <p><strong>2. 直接输入金额：</strong>输入任意价格并按 <strong>Enter</strong>，或点击 <strong>💵 金额</strong> 直接作为通用商品加入。</p>
      <p><strong>3. 数量乘倍：</strong>输入 <code>*3</code> 并按 <strong>Enter</strong>，可将最上方商品数量设为 3。</p>
      <p><strong>4. 本地存储与备份：</strong>数据保存在本地设备，可随时点击 <strong>导出 JSON</strong> 备份。</p>
    `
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
  const helpBox = document.getElementById('helpContent');
  if (helpBox && translations[lang].helpHtml) helpBox.innerHTML = translations[lang].helpHtml;
  renderCart();
  renderFamiliesQuick();
}
