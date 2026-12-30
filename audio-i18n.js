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
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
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
    helpBtn: "Help", priceWord: "Price", helpTitle: "How to use david POS",
    inputPlaceholder: "Barcode, price, or *3...", add: "Add",
    quickFamilies: "Product Families", currentSale: "Current Sale",
    clearCart: "Clear", finalPrice: "Final Price", payNow: "Complete Sale",
    howMuchCostsMe: " ? ",
    costPrefix: "Cost", profitPrefix: "Margin",
    familyName: "Family Name", buyPrice: "Buy Price", sellPrice: "Sell Price",
    discountPct: "Discount %", save: "Save",
    barcode: "Barcode", productName: "Product Name",
    randomProduct: "General Item", saleCompleted: "Sale completed!",
    emptyCart: "Cart is empty", off: "OFF",
    thFamily: "Family", thName: "Name", thBuy: "Buy", thSell: "Sell",
    thDiscount: "Discount", thActions: "Actions",
    editBtn: "Edit", delBtn: "Del", noneOption: "-- None --",
    shareBtn: "Share with a Friend", tipBtn: "Tip even $1",
    helpHtml: `
      <p><strong>1. Scan or Type Barcode:</strong> Enter a barcode (e.g. <code>101</code>) and press <strong>Add / Enter</strong>.</p>
      <p><strong>2. Quick Price (General Item):</strong> Type any price and press <strong>Enter</strong> (or click the <strong>Price</strong> button to force a price even if a barcode matches).</p>
      <p><strong>3. Multiply Latest Item:</strong> Type <code>*3</code> and press <strong>Enter</strong> to set the quantity of the top item to 3.</p>
      <p><strong>4. Backup & Offline:</strong> All data stays on your device. Use <strong>Export JSON</strong> to save a backup anytime.</p>
    `
  },
  he: {
    manageFamilies: "משפחות מוצרים", manageProducts: "מוצרים",
    exportJson: "ייצוא JSON", importJson: "ייבוא JSON",
    helpBtn: "עזרה", priceWord: "מחיר", helpTitle: "איך משתמשים ב-david POS",
    inputPlaceholder: "ברקוד, מחיר או *3...", add: "הוסף",
    quickFamilies: "משפחות מוצרים", currentSale: "מכירה נוכחית",
    clearCart: "נקה", finalPrice: "מחיר סופי", payNow: "סיום מכירה",
    howMuchCostsMe: " ? ",
    costPrefix: "עלות", profitPrefix: "רווח",
    familyName: "שם משפחה", buyPrice: "מחיר קנייה", sellPrice: "מחיר מכירה",
    discountPct: "הנחה %", save: "שמור",
    barcode: "ברקוד", productName: "שם מוצר",
    randomProduct: "פריט כללי", saleCompleted: "המכירה הושלמה!",
    emptyCart: "העגלה ריקה", off: "הנחה",
    thFamily: "משפחה", thName: "שם", thBuy: "קנייה", thSell: "מכירה",
    thDiscount: "הנחה", thActions: "פעולות",
    editBtn: "ערוך", delBtn: "מחק", noneOption: "-- ללא --",
    shareBtn: "שתף עם חבר", tipBtn: "טיפ של אפילו $1",
    helpHtml: `
      <p><strong>1. סריקה או הקלדת ברקוד:</strong> הזן ברקוד (לדוגמה <code>101</code>) ולחץ <strong>הוסף / Enter</strong>.</p>
      <p><strong>2. מחיר מהיר (פריט כללי):</strong> הקלד כל מחיר ולחץ <strong>Enter</strong> (או לחץ על כפתור <strong>מחיר</strong> כדי להוסיף כמחיר גם אם קיים ברקוד תואם).</p>
      <p><strong>3. הכפלת פריט אחרון:</strong> הקלד <code>*3</code> ולחץ <strong>Enter</strong> כדי לקבוע כמות 3 לפריט העליון בעגלה.</p>
      <p><strong>4. גיבוי ועבודה אופליין:</strong> כל הנתונים נשמרים מקומית במחשב. השתמש ב-<strong>ייצוא JSON</strong> לגיבוי בכל עת.</p>
    `
  },
  hi: {
    manageFamilies: "उत्पाद श्रेणियाँ", manageProducts: "उत्पाद",
    exportJson: "JSON निर्यात", importJson: "JSON आयात",
    helpBtn: "मदद", priceWord: "कीमत", helpTitle: "david POS का उपयोग कैसे करें",
    inputPlaceholder: "बारकोड, कीमत या *3...", add: "जोड़ें",
    quickFamilies: "उत्पाद श्रेणियाँ", currentSale: "वर्तमान बिक्री",
    clearCart: "साफ़ करें", finalPrice: "अंतिम मूल्य", payNow: "बिक्री पूरी करें",
    howMuchCostsMe: " ? ",
    costPrefix: "लागत", profitPrefix: "मार्जिन",
    familyName: "श्रेणी", buyPrice: "खरीद मूल्य", sellPrice: "बिक्री मूल्य",
    discountPct: "छूट %", save: "सहेजें",
    barcode: "बारकोड", productName: "उत्पाद",
    randomProduct: "सामान्य वस्तु", saleCompleted: "बिक्री सफल!",
    emptyCart: "कार्ट खाली है", off: "छूट",
    thFamily: "श्रेणी", thName: "नाम", thBuy: "खरीद", thSell: "बिक्री",
    thDiscount: "छूट", thActions: "क्रियाएं",
    editBtn: "संपादित करें", delBtn: "हटाएं", noneOption: "-- कोई नहीं --",
    shareBtn: "मित्र के साथ साझा करें", tipBtn: "टिप्प $1 भी",
    helpHtml: `
      <p><strong>1. बारकोड स्कैन करें:</strong> बारकोड लिखें (जैसे <code>101</code>) और <strong>Add</strong> दबाएं।</p>
      <p><strong>2. सामान्य कीमत:</strong> कोई भी कीमत लिखें और <strong>Price</strong> या <strong>Enter</strong> दबाएं।</p>
      <p><strong>3. मात्रा बढ़ाएं:</strong> सबसे ऊपर वाले उत्पाद को 3 से गुणा करने के लिए <code>*3</code> लिखें।</p>
      <p><strong>4. बैकअप:</strong> सारा डेटा आपके कंप्यूटर पर सुरक्षित रहता है। <strong>Export JSON</strong> से बैकअप लें।</p>
    `
  },
  zh: {
    manageFamilies: "商品分类", manageProducts: "商品管理",
    exportJson: "导出 JSON", importJson: "导入 JSON",
    helpBtn: "帮助", priceWord: "金额", helpTitle: "david POS 使用说明",
    inputPlaceholder: "条码、金额或 *3...", add: "添加",
    quickFamilies: "商品分类", currentSale: "当前订单",
    clearCart: "清空", finalPrice: "最终价格", payNow: "完成结账",
    howMuchCostsMe: " ？",
    costPrefix: "成本", profitPrefix: "利润",
    familyName: "分类", buyPrice: "进货价", sellPrice: "销售价",
    discountPct: "折扣 %", save: "保存",
    barcode: "条形码", productName: "商品名称",
    randomProduct: "通用商品", saleCompleted: "结账成功！",
    emptyCart: "购物车为空", off: "折",
    thFamily: "分类", thName: "名称", thBuy: "进货", thSell: "销售",
    thDiscount: "折扣", thActions: "操作",
    editBtn: "编辑", delBtn: "删除", noneOption: "-- 无 --",
    shareBtn: "分享给朋友", tipBtn: "打赏 $1",
    helpHtml: `
      <p><strong>1. 扫描或输入条码：</strong>输入商品条码（如 <code>101</code>）并按 <strong>添加 / Enter</strong>。</p>
      <p><strong>2. 直接输入金额：</strong>输入任意价格并按 <strong>Enter</strong>，或点击 <strong>金额</strong> 直接作为通用商品加入。</p>
      <p><strong>3. 数量乘倍：</strong>输入 <code>*3</code> 并按 <strong>Enter</strong>，可将最上方商品数量设为 3。</p>
      <p><strong>4. 本地存储与备份：</strong>数据保存在本地设备，可随时点击 <strong>导出 JSON</strong> 备份。</p>
    `
  }
};

let currentLang = localStorage.getItem('david_pos_lang') || 'en';
let currentCurrency = localStorage.getItem('david_pos_curr') || '₪';

function formatMoney(amount) {
  return `${currentCurrency}${Number(amount || 0).toFixed(2)}`;
}

function updatePriceBtnLabel() {
  const btn = document.getElementById('priceBtn');
  if (btn) btn.textContent = `${currentCurrency} ${translations[currentLang].priceWord}`;
}

function setCurrency(curr) {
  currentCurrency = curr;
  localStorage.setItem('david_pos_curr', curr);
  playSound('tap');
  document.querySelectorAll('.curr-btn').forEach(b => b.classList.toggle('active', b.dataset.curr === curr));
  updatePriceBtnLabel();
  renderCart();
  renderFamiliesQuick();
}

function setLang(lang) {
  currentLang = translations[lang] ? lang : 'en';
  localStorage.setItem('david_pos_lang', currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'he' ? 'rtl' : 'ltr';

  playSound('tap');
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (translations[currentLang][k]) el.textContent = translations[currentLang][k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.dataset.i18nPlaceholder;
    if (translations[currentLang][k]) el.placeholder = translations[currentLang][k];
  });
  updatePriceBtnLabel();
  const helpBox = document.getElementById('helpContent');
  if (helpBox && translations[currentLang].helpHtml) helpBox.innerHTML = translations[currentLang].helpHtml;
  renderCart();
  renderFamiliesQuick();
}
