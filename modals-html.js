document.getElementById('modalsRoot').innerHTML = `
  <!-- Modal 1: Product Families -->
  <div id="familiesModal" class="modal-backdrop">
    <div class="modal">
      <div class="modal-header">
        <h3 data-i18n="manageFamilies">Product Families</h3>
        <button class="close-modal" onclick="closeModal('familiesModal')">&times;</button>
      </div>
      <div class="modal-body">
        <form id="familyForm" class="form-grid" onsubmit="saveFamily(event)">
          <input type="hidden" id="famId" />
          <div class="form-group"><label data-i18n="familyName">Family Name</label><input id="famName" required /></div>
          <div class="form-group"><label data-i18n="buyPrice">Buy Price</label><input id="famBuy" type="number" step="0.01" required /></div>
          <div class="form-group"><label data-i18n="sellPrice">Sell Price</label><input id="famSell" type="number" step="0.01" required /></div>
          <div class="form-group"><label data-i18n="discountPct">Discount %</label><input id="famDiscount" type="number" step="1" min="0" max="100" value="0" /></div>
          <button type="submit" class="btn btn-success" style="align-self:end;" data-i18n="save">Save</button>
        </form>
        <table>
          <thead>
            <tr>
              <th data-i18n="thFamily">Family</th>
              <th data-i18n="thBuy">Buy</th>
              <th data-i18n="thSell">Sell</th>
              <th data-i18n="thDiscount">Discount</th>
              <th data-i18n="thActions">Actions</th>
            </tr>
          </thead>
          <tbody id="familiesTableBody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Modal 2: Products -->
  <div id="productsModal" class="modal-backdrop">
    <div class="modal">
      <div class="modal-header">
        <h3 data-i18n="manageProducts">Products</h3>
        <button class="close-modal" onclick="closeModal('productsModal')">&times;</button>
      </div>
      <div class="modal-body">
        <form id="productForm" class="form-grid" onsubmit="saveProduct(event)">
          <input type="hidden" id="prodEditOriginalBarcode" />
          <div class="form-group"><label data-i18n="barcode">Barcode</label><input id="prodBarcode" required /></div>
          <div class="form-group"><label data-i18n="productName">Product Name</label><input id="prodName" required /></div>
          <div class="form-group"><label data-i18n="familyName">Family</label><select id="prodFamily" onchange="autofillFromFamily()"></select></div>
          <div class="form-group"><label data-i18n="buyPrice">Buy Price</label><input id="prodBuy" type="number" step="0.01" required /></div>
          <div class="form-group"><label data-i18n="sellPrice">Sell Price</label><input id="prodSell" type="number" step="0.01" required /></div>
          <button type="submit" class="btn btn-success" style="align-self:end;" data-i18n="save">Save</button>
        </form>
        <table>
          <thead>
            <tr>
              <th data-i18n="barcode">Barcode</th>
              <th data-i18n="thName">Name</th>
              <th data-i18n="thFamily">Family</th>
              <th data-i18n="thBuy">Buy</th>
              <th data-i18n="thSell">Sell</th>
              <th data-i18n="thActions">Actions</th>
            </tr>
          </thead>
          <tbody id="productsTableBody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Quick Family Picker Modal -->
  <div id="familyPickerModal" class="modal-backdrop">
    <div class="modal" style="max-width:520px;">
      <div class="modal-header">
        <h3 id="pickerTitle">Family</h3>
        <button class="close-modal" onclick="closeModal('familyPickerModal')">&times;</button>
      </div>
      <div id="pickerBody" class="modal-body"></div>
    </div>
  </div>

  <!-- Receipt / Sale Summary Modal -->
  <div id="receiptModal" class="modal-backdrop">
    <div class="modal" style="max-width:440px;">
      <div class="modal-header no-print">
        <h3>🧾 <span data-i18n="receiptTitle">Sale Summary</span></h3>
        <button class="close-modal" onclick="closeModal('receiptModal')">&times;</button>
      </div>
      <div class="modal-body">
        <div id="receiptPrintArea" class="receipt-box"></div>
        <div class="receipt-actions no-print">
          <button class="btn btn-primary" style="flex:1; justify-content:center; font-size:18px;" onclick="window.print()">
            🖨️ <span data-i18n="printReceipt">Print Receipt</span>
          </button>
          <button class="btn btn-success" style="flex:1; justify-content:center; font-size:18px;" onclick="closeModal('receiptModal')">
            ✓ <span data-i18n="newSale">Next Sale</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Help Modal -->
  <div id="helpModal" class="modal-backdrop">
    <div class="modal" style="max-width:540px;">
      <div class="modal-header">
        <h3>❓ <span data-i18n="helpTitle">How to use david POS</span></h3>
        <button class="close-modal" onclick="closeModal('helpModal')">&times;</button>
      </div>
      <div class="modal-body" id="helpContent" style="font-size:17px; line-height:1.6;"></div>
    </div>
  </div>

  <!-- Support / Tip Modal -->
  <div id="supportModal" class="modal-backdrop">
    <div class="modal" style="max-width:460px; text-align:center;">
      <div class="modal-header">
        <h3>☕ Support david POS</h3>
        <button class="close-modal" onclick="hideSupportModal()">&times;</button>
      </div>
      <div class="modal-body" style="gap:16px;">
        <p style="font-size:18px; line-height:1.5;">
          <strong>david POS</strong> is 100% free with no monthly fees.<br/>
          If it helps your business, feel free to send a tip — <strong>even $1 is greatly appreciated!</strong> ❤️
        </p>
        <div style="background:#f6f7fb; padding:14px; border-radius:10px; border:1px solid var(--border);">
          <div style="font-size:15px; color:var(--text-muted);">Send a tip via <strong>Bit</strong> to:</div>
          <div style="font-size:24px; font-weight:800; color:var(--primary); margin-top:4px;">052-5914007</div>
        </div>
        <button class="btn btn-success" style="justify-content:center; font-size:17px;" onclick="sendSupportWhatsApp()">
          💬 Say Thanks on WhatsApp
        </button>
        <button class="btn btn-outline" style="justify-content:center; font-size:15px;" onclick="hideSupportModal()">
          Back to Cash Register
        </button>
      </div>
    </div>
  </div>
`;
