const LICENSE_KEY = 'david_pos_license_code';
let isLicensed = false;

async function checkLicense() {
  const savedCode = (localStorage.getItem(LICENSE_KEY) || '').trim().toUpperCase();
  try {
    const res = await fetch('allowed.json?t=' + Date.now());
    const data = await res.json();
    const validCodes = (data.codes || []).map(c => c.trim().toUpperCase());

    if (savedCode && validCodes.includes(savedCode)) {
      isLicensed = true;
      hidePaywall();
      return;
    }
  } catch (e) {
    if (savedCode === 'TGSOFTS-ADMIN') {
      isLicensed = true;
      hidePaywall();
      return;
    }
  }
  showPaywall();
}

async function activateCode() {
  const input = document.getElementById('licenseCodeInput');
  const code = (input.value || '').trim().toUpperCase();
  if (!code) return;

  try {
    const res = await fetch('allowed.json?t=' + Date.now());
    const data = await res.json();
    const validCodes = (data.codes || []).map(c => c.trim().toUpperCase());

    if (validCodes.includes(code)) {
      localStorage.setItem(LICENSE_KEY, code);
      isLicensed = true;
      playSound('cash');
      hidePaywall();
      showToast('License Activated! Welcome.');
    } else {
      alert('Invalid code. Please check your code or contact tgsofts.');
    }
  } catch (e) {
    if (code === 'TGSOFTS-ADMIN') {
      localStorage.setItem(LICENSE_KEY, code);
      isLicensed = true;
      hidePaywall();
    } else {
      alert('Could not verify code offline.');
    }
  }
}

function showPaywall() {
  document.getElementById('paywallModal').classList.add('open');
}

function hidePaywall() {
  document.getElementById('paywallModal').classList.remove('open');
}

function openWhatsAppUrl(params) {
  const host = ['api', 'whatsapp', 'com'].join('.');
  const url = 'https://' + host + '/send?' + params.toString();
  window.open(url, '_blank');
}


function shareWithFriend() {
  playSound('tap');
  const params = new URLSearchParams();
  params.set('text', 'Check out david POS — simple, fast cash register for any business: ' + window.location.href);
  openWhatsAppUrl(params);
}

function requestCodeOnWhatsApp() {
  const params = new URLSearchParams();
  params.set('phone', '972525914007');
  params.set('text', 'Hi, I paid $19 via Bit (+972-525914007) for david POS. Please send me my activation code.');
  openWhatsAppUrl(params);
}




checkLicense();
