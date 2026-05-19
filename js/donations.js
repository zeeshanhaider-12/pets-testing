document.addEventListener('DOMContentLoaded', async () => {
  await initAppPage('donations.html', 'Donations', 'Track donor contributions and shelter funds');

  const modal = document.getElementById('donation-modal');
  const form = document.getElementById('donation-form');
  const listEl = document.getElementById('donations-list');
  const statsEl = document.getElementById('donation-stats');
  const searchInput = document.getElementById('donation-search');
  const filterMethod = document.getElementById('filter-method');
  const modalTitle = document.getElementById('donation-modal-title');
  const submitBtn = document.getElementById('donation-form-submit');

  const EDIT_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>';
  const TRASH_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>';

  const METHOD_BADGE = {
    Cash: 'badge-available',
    Bank: 'badge-dog',
    Card: 'badge-cat',
    Online: 'badge-adopted',
  };

  let allDonations = [];
  let editingId = null;

  function formatMoney(n) {
    return 'Rs. ' + Number(n).toLocaleString('en-PK', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  function formatDate(d) {
    if (!d) return '';
    const dt = new Date(d + 'T00:00:00');
    return dt.toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function todayIso() {
    return new Date().toISOString().slice(0, 10);
  }

  function setModalMode(mode) {
    const isEdit = mode === 'edit';
    modalTitle.textContent = isEdit ? 'Edit Donation' : 'Record Donation';
    submitBtn.textContent = isEdit ? 'Update Donation' : 'Save Donation';
  }

  function openModal() {
    editingId = null;
    setModalMode('create');
    form.reset();
    form.elements.donated_at.value = todayIso();
    modal.classList.add('open');
    setModalScrollLock(true);
  }

  function openEditModal(row) {
    editingId = row.id;
    setModalMode('edit');
    form.reset();
    form.elements.donor_name.value = row.donor_name || '';
    form.elements.email.value = row.email || '';
    form.elements.phone.value = row.phone || '';
    form.elements.amount.value = row.amount ?? '';
    form.elements.payment_method.value = row.payment_method || 'Cash';
    form.elements.donated_at.value = row.donated_at || todayIso();
    form.elements.notes.value = row.notes || '';
    modal.classList.add('open');
    setModalScrollLock(true);
  }

  function closeModal() {
    modal.classList.remove('open');
    syncModalScrollLock();
    form.reset();
    editingId = null;
    setModalMode('create');
  }

  function renderStats(stats) {
    statsEl.innerHTML = `
      <div class="card stat-card">
        <p class="stat-label">Total Raised</p>
        <p class="stat-value">${formatMoney(stats.total_amount)}</p>
        <p class="stat-hint" style="color:var(--brand)">${stats.total_count} donation(s) all time</p>
      </div>
      <div class="card stat-card">
        <p class="stat-label">This Month</p>
        <p class="stat-value">${formatMoney(stats.month_amount)}</p>
        <p class="stat-hint" style="color:var(--success)">${stats.month_count} donation(s) this month</p>
      </div>`;
  }

  function applyFilters() {
    const q = searchInput.value.toLowerCase().trim();
    const methodVal = filterMethod.value;
    listEl.querySelectorAll('.donation-row').forEach((row) => {
      const text = row.textContent.toLowerCase();
      const rowMethod = row.dataset.method || '';
      const matchSearch = !q || text.includes(q);
      const matchMethod = !methodVal || rowMethod === methodVal;
      row.style.display = matchSearch && matchMethod ? '' : 'none';
    });
  }

  function renderList() {
    if (!allDonations.length) {
      listEl.innerHTML = '<div class="card empty-state">No donations yet. Click <strong>+ Record Donation</strong>.</div>';
      return;
    }

    listEl.innerHTML = allDonations.map((d) => {
      const badgeClass = METHOD_BADGE[d.payment_method] || 'badge-other';
      const contact = [d.email, d.phone].filter(Boolean).join(' · ') || 'No contact on file';
      return `
      <article class="donation-row card" data-method="${escapeHtml(d.payment_method)}" data-id="${d.id}">
        <div class="donation-row-main">
          <div class="donation-row-top">
            <h3>${escapeHtml(d.donor_name)}</h3>
            <span class="badge ${badgeClass}">${escapeHtml(d.payment_method)}</span>
          </div>
          <p class="donation-amount">${formatMoney(d.amount)}</p>
          <div class="stray-row-chips">
            <span class="stray-chip">${formatDate(d.donated_at)}</span>
            <span class="stray-chip">${escapeHtml(contact)}</span>
            ${d.notes ? `<span class="stray-chip">${escapeHtml(truncateText(d.notes, 60))}</span>` : ''}
          </div>
        </div>
        <div class="stray-row-actions">
          <button type="button" class="btn btn-sm btn-glow-edit" data-edit="${d.id}" title="Edit">${EDIT_SVG}</button>
          <button type="button" class="btn btn-sm btn-glow-delete" data-delete="${d.id}" data-name="${escapeHtml(d.donor_name)}" title="Delete">${TRASH_SVG}</button>
        </div>
      </article>`;
    }).join('');

    listEl.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = allDonations.find((x) => String(x.id) === btn.dataset.edit);
        if (row) openEditModal(row);
      });
    });

    listEl.querySelectorAll('[data-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ok = await showConfirm('Remove donation from "' + btn.dataset.name + '"?', 'Delete donation?');
        if (!ok) return;
        showLoader(true);
        const res = await apiFetch(API_BASE + 'donations.php', {
          method: 'POST',
          body: JSON.stringify({ action: 'delete', id: parseInt(btn.dataset.delete, 10) }),
        });
        showLoader(false);
        if (res.success) {
          showToast(res.message, 'success');
          loadDonations();
        } else {
          showToast(res.message || 'Delete failed', 'error');
        }
      });
    });

    applyFilters();
  }

  async function loadDonations() {
    showLoader(true);
    const data = await apiFetch(API_BASE + 'donations.php');
    showLoader(false);

    if (!data.success) {
      showToast(data.message || 'Failed to load donations', 'error');
      return;
    }

    allDonations = data.donations || [];
    renderStats(data.stats || { total_amount: 0, total_count: 0, month_amount: 0, month_count: 0 });
    renderList();
  }

  document.getElementById('open-donation-modal').addEventListener('click', openModal);
  document.getElementById('close-donation-modal').addEventListener('click', closeModal);
  document.getElementById('cancel-donation-modal').addEventListener('click', closeModal);
  document.getElementById('donation-modal-overlay').addEventListener('click', closeModal);
  searchInput.addEventListener('keyup', applyFilters);
  filterMethod.addEventListener('change', applyFilters);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      action: editingId ? 'update' : 'create',
      donor_name: form.elements.donor_name.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      amount: parseFloat(form.elements.amount.value, 10),
      payment_method: form.elements.payment_method.value,
      donated_at: form.elements.donated_at.value,
      notes: form.elements.notes.value.trim(),
    };
    if (editingId) payload.id = editingId;

    showLoader(true);
    const res = await apiFetch(API_BASE + 'donations.php', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    showLoader(false);

    if (res.success) {
      showToast(res.message, 'success');
      closeModal();
      loadDonations();
    } else {
      showToast(res.message || 'Could not save', 'error');
    }
  });

  await loadDonations();
});
