function getAppFolder() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  const htmlIdx = parts.indexOf('html');
  if (htmlIdx > 0) {
    return parts.slice(0, htmlIdx).join('/');
  }
  return parts[0] || 'FurEver-Home';
}

const APP_FOLDER = getAppFolder();
const APP_URL = window.location.origin + '/' + encodeURI(APP_FOLDER);
const HTML_BASE = APP_URL + '/html';
const API_BASE = 'local://';

const API = {
  session: API_BASE + 'session.php',
  logout: API_BASE + 'logout.php',
  check: API_BASE + 'check.php',
};

function parseApiUrl(url) {
  const clean = String(url).replace(/^\.\.\/php\/api\//, '').replace(/^local:\/\//, '');
  const [file, qs] = clean.split('?');
  const query = {};
  if (qs) {
    new URLSearchParams(qs).forEach((v, k) => { query[k] = v; });
  }
  return { file, query };
}

async function apiFetch(url, options = {}) {
  const { file, query } = parseApiUrl(url);
  const method = (options.method || 'GET').toUpperCase();
  let body = null;
  if (options.body) {
    try {
      body = JSON.parse(options.body);
    } catch (e) {
      body = null;
    }
  }
  try {
    return await FurEverAPI.request(file, method, body, query, false);
  } catch (err) {
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}

async function requireAuth() {
  const data = await apiFetch(API.session);
  if (!data.logged_in) {
    window.location.href = 'login.html';
    return null;
  }
  return data.user;
}

const SIDEBAR_NAV = [
  { href: 'dashboard.html', label: 'Command Center' },
  { href: 'manage-pets.html', label: 'Manage Strays' },
  { href: 'data-display.html', label: 'Roster Analytics' },
  { href: 'medical.html', label: 'Medical Ward' },
  { href: 'donations.html', label: 'Donations' },
  { href: 'settings.html', label: 'Profile Settings' },
];

function renderSidebarHtml(activePage) {
  const links = SIDEBAR_NAV.map((item) => {
    const active = item.href === activePage ? ' active' : '';
    return `<a href="${item.href}" class="nav-link${active}" data-page="${item.href}">${item.label}</a>`;
  }).join('');

  return `
<aside class="sidebar">
  <div class="sidebar-brand">
    <div class="sidebar-logo">
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    </div>
    <div>
      <h1>FurEver Home</h1>
      <p>Rescue &amp; Adoption</p>
    </div>
  </div>
  <nav class="sidebar-nav">${links}</nav>
  <div class="sidebar-footer">
    <a href="#" class="nav-link logout" id="logout-btn">Logout</a>
  </div>
</aside>`;
}

async function loadSidebar(activePage) {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  container.innerHTML = renderSidebarHtml(activePage);

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      clearSession();
      window.location.href = 'login.html';
    });
  }
}

function setUserPill(user) {
  const nameEl = document.getElementById('user-name');
  const avatarEl = document.getElementById('user-avatar');
  if (nameEl) nameEl.textContent = user.username;
  if (avatarEl) avatarEl.textContent = user.username.charAt(0).toUpperCase();
}

function initUserPillLink() {
  const pill = document.querySelector('.user-pill');
  if (!pill || pill.dataset.settingsLink === '1') return;
  pill.dataset.settingsLink = '1';
  pill.setAttribute('role', 'link');
  pill.setAttribute('tabindex', '0');
  pill.setAttribute('title', 'Open profile settings');

  const goSettings = () => {
    window.location.href = 'settings.html';
  };

  pill.addEventListener('click', goSettings);
  pill.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goSettings();
    }
  });
}

const TOAST_DURATION_MS = 3000;

function showAlert(containerId, message, type = 'success') {
  showToast(message, type);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function formatDateShort(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const PET_STATUSES = ['Available', 'Adopted', 'Critical', 'Sick', 'In Treatment'];

function statusBadge(status) {
  const map = {
    Available: 'badge-available',
    Adopted: 'badge-adopted',
    Critical: 'badge-critical',
    Sick: 'badge-sick',
    'In Treatment': 'badge-treatment',
  };
  const cls = map[status] || 'badge-available';
  return '<span class="badge ' + cls + '">' + escapeHtml(status || 'Available') + '</span>';
}

const PET_TYPES = ['Dog', 'Cat', 'Rabbit', 'Other'];

function typeBadge(type) {
  const map = {
    Dog: 'badge-dog',
    Cat: 'badge-cat',
    Rabbit: 'badge-rabbit',
    Other: 'badge-other',
  };
  const cls = map[type] || 'badge-other';
  return '<span class="badge ' + cls + '">' + escapeHtml(type) + '</span>';
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

const PET_PLACEHOLDER_IMAGES = {
  Dog: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
  Cat: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80',
  Rabbit: 'https://images.unsplash.com/photo-1585110396000-77bffe2ae6b2?w=600&q=80',
  Other: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&q=80',
};

function petImageUrl(pet) {
  const type = (pet && pet.type) || 'Dog';
  if (!pet || !pet.image_url) {
    return PET_PLACEHOLDER_IMAGES[type] || PET_PLACEHOLDER_IMAGES.Dog;
  }
  const url = String(pet.image_url).trim();
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
  if (url.startsWith('uploads/')) return '../' + url;
  return url;
}

function truncateText(text, max) {
  if (!text) return '';
  return text.length <= max ? text : text.slice(0, max) + 'â€¦';
}

function setModalScrollLock(on) {
  document.documentElement.classList.toggle('modal-open', on);
  document.body.classList.toggle('modal-open', on);
}

function syncModalScrollLock() {
  setModalScrollLock(!!document.querySelector('.modal.open'));
}

function initAppUI() {
  if (document.getElementById('app-ui-root')) return;

  const root = document.createElement('div');
  root.id = 'app-ui-root';
  root.innerHTML = `
    
    <div id="toast-container" class="toast-container" aria-live="polite"></div>
    <div id="global-loader" class="loader-overlay hidden">
      <div class="loader-spinner"></div>
      <p>Loading...</p>
    </div>
    
    <div class="modal" id="confirm-modal">
      <div class="modal-overlay" id="confirm-overlay"></div>
      <div class="modal-panel">
        <div class="modal-content confirm-box">
          <h3 id="confirm-title">Confirm</h3>
          <p id="confirm-message"></p>
          <div class="modal-actions">
            <button type="button" class="btn btn-secondary" id="confirm-cancel">Cancel</button>
            <button type="button" class="btn btn-primary" id="confirm-ok">Confirm</button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal" id="pet-view-modal">
      <div class="modal-overlay" id="pet-view-overlay"></div>
      <div class="modal-panel">
        <div class="modal-content view-pet-modal">
          <button type="button" class="modal-close view-close" id="pet-view-close">&times;</button>
          <div id="pet-view-body"></div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(root);

  document.getElementById('confirm-cancel').addEventListener('click', () => {
    document.getElementById('confirm-modal').classList.remove('open');
    syncModalScrollLock();
  });
  document.getElementById('confirm-overlay').addEventListener('click', () => {
    document.getElementById('confirm-modal').classList.remove('open');
    syncModalScrollLock();
  });
  document.getElementById('pet-view-close').addEventListener('click', closePetView);
  document.getElementById('pet-view-overlay').addEventListener('click', closePetView);
}

function showToast(message, type = 'success') {
  if (!message) return;
  initAppUI();
  const box = document.getElementById('toast-container');
  if (!box) return;

  const el = document.createElement('div');
  el.className = 'toast toast-' + (type === 'error' ? 'error' : 'success');
  el.setAttribute('role', 'status');
  el.textContent = message;
  box.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));

  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 280);
  }, TOAST_DURATION_MS);
}

function showLoader(show) {
  initAppUI();
  document.getElementById('global-loader').classList.toggle('hidden', !show);
}

function showConfirm(message, title) {
  initAppUI();
  return new Promise((resolve) => {
    document.getElementById('confirm-title').textContent = title || 'Confirm action';
    document.getElementById('confirm-message').textContent = message;
    const modal = document.getElementById('confirm-modal');
    const okBtn = document.getElementById('confirm-ok');
    modal.classList.add('open');
    setModalScrollLock(true);

    const done = (result) => {
      modal.classList.remove('open');
      syncModalScrollLock();
      okBtn.removeEventListener('click', onOk);
      resolve(result);
    };
    const onOk = () => done(true);
    okBtn.addEventListener('click', onOk);
    document.getElementById('confirm-cancel').onclick = () => done(false);
    document.getElementById('confirm-overlay').onclick = () => done(false);
  });
}

async function apiUpload(url, formData) {
  showLoader(true);
  try {
    const { file } = parseApiUrl(url);
    const body = {};
    for (const [key, value] of formData.entries()) {
      body[key] = value;
    }
    return await FurEverAPI.request(file, 'POST', body, {}, true);
  } catch (e) {
    return { success: false, message: 'Upload failed.' };
  } finally {
    showLoader(false);
  }
}

function closePetView() {
  const m = document.getElementById('pet-view-modal');
  if (m) m.classList.remove('open');
  syncModalScrollLock();
}

function openPetView(pet) {
  initAppUI();
  const img = petImageUrl(pet);
  document.getElementById('pet-view-body').innerHTML = `
    <img class="view-pet-img" src="${img}" alt="${escapeHtml(pet.name)}">
    <div class="view-pet-info">
      <div class="pet-card-header" style="margin-bottom:0.75rem">
        ${typeBadge(pet.type)} ${statusBadge(pet.status)}
      </div>
      <h2>${escapeHtml(pet.name)}</h2>
      <p class="meta">${escapeHtml(pet.breed)} &bull; Age ${pet.age}</p>
      <p class="pet-desc">${escapeHtml(pet.description || 'No description.')}</p>
      <ul class="view-details-list">
        <li><strong>Status:</strong> ${escapeHtml(pet.status)}</li>
        <li><strong>Location:</strong> ${escapeHtml(pet.location)}</li>
        <li><strong>Contact:</strong> ${escapeHtml(pet.contact_info)}</li>
        <li><strong>Registered:</strong> ${formatDate(pet.created_at)}</li>
      </ul>
    </div>`;
  document.getElementById('pet-view-modal').classList.add('open');
  setModalScrollLock(true);
}

async function initAppPage(activePage, topbarTitle, topbarSubtitle) {
  initAppUI();
  const user = await requireAuth();
  if (!user) return null;

  await loadSidebar(activePage);
  setUserPill(user);
  initUserPillLink();

  const titleEl = document.getElementById('page-title');
  const subEl = document.getElementById('page-subtitle');
  if (titleEl) titleEl.textContent = topbarTitle;
  if (subEl) subEl.textContent = topbarSubtitle;

  return user;
}
