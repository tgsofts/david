function showSupportModal() {
  playSound('tap');
  document.getElementById('supportModal').classList.add('open');
}

function hideSupportModal() {
  document.getElementById('supportModal').classList.remove('open');
}

function openWhatsAppUrl(params) {
  const host = ['api', 'whatsapp', 'com'].join('.');
  const url = 'https://' + host + '/send?' + params.toString();
  window.open(url, '_blank');
}

function shareWithFriend() {
  playSound('tap');
  const params = new URLSearchParams();
  params.set('text', 'Check out david POS — simple, fast, 100% FREE cash register for any business: ' + window.location.href);
  openWhatsAppUrl(params);
}

function sendSupportWhatsApp() {
  playSound('cash');
  const params = new URLSearchParams();
  params.set('phone', '972525914007');
  params.set('text', 'Hi! I use david POS and wanted to send a tip/support via Bit (+972-525914007). Keep up the great work!');
  openWhatsAppUrl(params);
}
