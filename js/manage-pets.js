document.addEventListener('DOMContentLoaded', async () => {

  await initAppPage('manage-pets.html', 'Manage Strays', 'Add, search, update status, remove records');



  const modal = document.getElementById('pet-modal');

  const statusDropdown = document.getElementById('status-dropdown');

  const statusDropdownList = document.getElementById('status-dropdown-list');

  const statusDropdownLabel = document.getElementById('status-dropdown-label');

  let statusAnchor = null;

  const form = document.getElementById('pet-form');

  const petsList = document.getElementById('pets-list');

  const searchInput = document.getElementById('pet-search');

  const filterType = document.getElementById('filter-type');

  const filterStatus = document.getElementById('filter-status');

  const uploadZone = document.getElementById('upload-zone');

  const fileInput = document.getElementById('pet_image');

  const uploadPreview = document.getElementById('upload-preview');

  const uploadPlaceholder = document.getElementById('upload-placeholder');



  const TRASH_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>';

  const EYE_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>';

  const STATUS_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>';
  const EDIT_SVG = '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>';

  const modalTitle = document.getElementById('pet-modal-title');
  const submitBtn = document.getElementById('pet-form-submit');



  const STATUS_HINTS = {

    Available: 'Ready for adoption',

    Adopted: 'Successfully placed',

    Critical: 'Urgent medical - shows in analytics',

    Sick: 'Needs care - shows in analytics',

    'In Treatment': 'Under vet care - shows in analytics',

  };



  let allPets = [];
  let statusEditPetId = null;
  let editingPetId = null;



  function resetUploadPreview() {

    fileInput.value = '';

    uploadPreview.src = '';

    uploadPreview.classList.add('hidden');

    uploadPlaceholder.classList.remove('hidden');

    uploadZone.classList.remove('has-file');

  }



  function showFilePreview(file) {

    if (!file || !file.type.startsWith('image/')) {

      showToast('Please choose an image file.', 'error');

      return;

    }

    const reader = new FileReader();

    reader.onload = (e) => {

      uploadPreview.src = e.target.result;

      uploadPreview.classList.remove('hidden');

      uploadPlaceholder.classList.add('hidden');

      uploadZone.classList.add('has-file');

    };

    reader.readAsDataURL(file);

  }



  uploadZone.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', () => {

    if (fileInput.files[0]) showFilePreview(fileInput.files[0]);

  });

  uploadZone.addEventListener('dragover', (e) => {

    e.preventDefault();

    uploadZone.classList.add('dragover');

  });

  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));

  uploadZone.addEventListener('drop', (e) => {

    e.preventDefault();

    uploadZone.classList.remove('dragover');

    if (e.dataTransfer.files[0]) {

      fileInput.files = e.dataTransfer.files;

      showFilePreview(e.dataTransfer.files[0]);

    }

  });



  function setModalMode(mode) {
    const isEdit = mode === 'edit';
    modalTitle.textContent = isEdit ? 'Edit Stray' : 'Add New Stray';
    submitBtn.textContent = isEdit ? 'Update Record' : 'Save to Database';
  }

  function openModal() {
    editingPetId = null;
    setModalMode('create');
    form.reset();
    resetUploadPreview();
    modal.classList.add('open');
    setModalScrollLock(true);
  }

  function openEditModal(pet) {
    editingPetId = pet.id;
    setModalMode('edit');
    form.reset();
    resetUploadPreview();

    form.elements.name.value = pet.name || '';
    form.elements.breed.value = pet.breed || '';
    form.elements.age.value = pet.age ?? 1;
    form.elements.type.value = pet.type || 'Dog';
    form.elements.location.value = pet.location || '';
    form.elements.contact_info.value = pet.contact_info || '';
    form.elements.description.value = pet.description || '';

    const img = petImageUrl(pet);
    if (img) {
      uploadPreview.src = img;
      uploadPreview.classList.remove('hidden');
      uploadPlaceholder.classList.add('hidden');
      uploadZone.classList.add('has-file');
    }

    modal.classList.add('open');
    setModalScrollLock(true);
  }

  function closeModal() {
    modal.classList.remove('open');
    syncModalScrollLock();
    form.reset();
    resetUploadPreview();
    editingPetId = null;
    setModalMode('create');
  }



  function closeStatusDropdown() {
    statusDropdown.classList.add('hidden');
    statusEditPetId = null;
    statusAnchor = null;
  }

  function positionStatusDropdown(anchor) {
    const rect = anchor.getBoundingClientRect();
    const dropRect = statusDropdown.getBoundingClientRect();
    let top = rect.bottom + 6;
    let left = rect.left;

    if (left + dropRect.width > window.innerWidth - 8) {
      left = window.innerWidth - dropRect.width - 8;
    }
    if (left < 8) left = 8;
    if (top + dropRect.height > window.innerHeight - 8) {
      top = rect.top - dropRect.height - 6;
    }
    if (top < 8) top = 8;

    statusDropdown.style.top = top + 'px';
    statusDropdown.style.left = left + 'px';
  }

  function openStatusDropdown(pet, anchor) {
    statusEditPetId = pet.id;
    statusAnchor = anchor;
    statusDropdownLabel.textContent = pet.name;

    statusDropdownList.innerHTML = PET_STATUSES.map((s) => {
      const active = pet.status === s ? ' is-active' : '';
      const medical = ['Critical', 'Sick', 'In Treatment'].includes(s) ? ' is-medical' : '';
      return `<button type="button" class="status-dropdown-item${active}${medical}" data-pick-status="${s}">${escapeHtml(s)}</button>`;
    }).join('');

    statusDropdownList.querySelectorAll('[data-pick-status]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        saveStatus(btn.dataset.pickStatus);
      });
    });

    statusDropdown.classList.remove('hidden');
    statusDropdown.style.top = '-9999px';
    statusDropdown.style.left = '0';
    requestAnimationFrame(() => positionStatusDropdown(anchor));
  }



  async function saveStatus(newStatus) {

    if (!statusEditPetId) return;

    showLoader(true);

    const res = await apiFetch(API_BASE + 'pets.php', {

      method: 'POST',

      body: JSON.stringify({ action: 'update_status', id: statusEditPetId, status: newStatus }),

    });

    showLoader(false);

    if (res.success) {

      showToast(res.message, 'success');

      closeStatusDropdown();

      loadPets();

    } else {

      showToast(res.message || 'Update failed', 'error');

    }

  }



  document.getElementById('open-pet-modal').addEventListener('click', openModal);

  document.getElementById('close-pet-modal').addEventListener('click', closeModal);

  document.getElementById('cancel-pet-modal').addEventListener('click', closeModal);

  document.getElementById('pet-modal-overlay').addEventListener('click', closeModal);

  document.addEventListener('click', (e) => {
    if (statusDropdown.classList.contains('hidden')) return;
    if (statusDropdown.contains(e.target)) return;
    if (statusAnchor && statusAnchor.contains(e.target)) return;
    closeStatusDropdown();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeStatusDropdown();
  });

  window.addEventListener('resize', () => {
    if (!statusDropdown.classList.contains('hidden') && statusAnchor) {
      positionStatusDropdown(statusAnchor);
    }
  });



  function applyFilters() {

    const q = searchInput.value.toLowerCase().trim();

    const typeVal = filterType.value;

    const statusVal = filterStatus.value;



    petsList.querySelectorAll('.stray-row').forEach((row) => {

      const text = row.textContent.toLowerCase();

      const rowType = row.dataset.type || '';

      const rowStatus = row.dataset.status || '';

      const matchSearch = !q || text.includes(q);

      const matchType = !typeVal || rowType === typeVal;

      const matchStatus = !statusVal || rowStatus === statusVal;

      row.style.display = matchSearch && matchType && matchStatus ? '' : 'none';

    });

  }



  searchInput.addEventListener('keyup', applyFilters);

  filterType.addEventListener('change', applyFilters);

  filterStatus.addEventListener('change', applyFilters);



  function renderTable() {

    if (!allPets.length) {

            petsList.innerHTML = '<div class="card empty-state">No strays yet. Click <strong>Add New Stray</strong>.</div>';

      return;

    }



    petsList.innerHTML = allPets.map((pet) => {
      const img = petImageUrl(pet);
      return `
      <article class="stray-row card" data-type="${pet.type}" data-status="${pet.status}" data-id="${pet.id}">
        <img class="stray-row-thumb" src="${img}" alt="" loading="lazy" data-view="${pet.id}" onerror="this.onerror=null;this.src='${PET_PLACEHOLDER_IMAGES.Dog}'">
        <div class="stray-row-main">
          <div class="stray-row-top">
            <h3 data-view="${pet.id}">${escapeHtml(pet.name)}</h3>
            ${statusBadge(pet.status)}
            ${typeBadge(pet.type)}
          </div>
          <div class="stray-row-chips">
            <span class="stray-chip">${escapeHtml(pet.breed)}</span>
            <span class="stray-chip">Age ${pet.age}</span>
            <span class="stray-chip">${escapeHtml(pet.location)}</span>
            <span class="stray-chip">${escapeHtml(pet.contact_info)}</span>
          </div>
        </div>
        <div class="stray-row-actions">
          <button type="button" class="btn btn-sm btn-secondary" data-view="${pet.id}" title="View">${EYE_SVG}</button>
          <button type="button" class="btn btn-sm btn-glow-edit" data-edit-pet="${pet.id}" title="Edit">${EDIT_SVG}</button>
          <button type="button" class="btn btn-sm btn-glow-status" data-edit-status="${pet.id}" title="Change status">${STATUS_SVG}</button>
          <button type="button" class="btn btn-sm btn-glow-delete" data-delete="${pet.id}" data-name="${escapeHtml(pet.name)}" title="Delete">${TRASH_SVG}</button>
        </div>
      </article>`;
    }).join('');



    petsList.querySelectorAll('[data-view]').forEach((el) => {

      el.addEventListener('click', () => {

        const pet = allPets.find((p) => String(p.id) === el.dataset.view);

        if (pet) openPetView(pet);

      });

    });



    petsList.querySelectorAll('[data-edit-pet]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pet = allPets.find((p) => String(p.id) === btn.dataset.editPet);
        if (pet) openEditModal(pet);
      });
    });

    petsList.querySelectorAll('[data-edit-status]').forEach((btn) => {

      btn.addEventListener('click', (e) => {

        e.stopPropagation();

        const pet = allPets.find((p) => String(p.id) === btn.dataset.editStatus);

        if (!pet) return;

        if (!statusDropdown.classList.contains('hidden') && statusEditPetId === pet.id) {
          closeStatusDropdown();
          return;
        }

        openStatusDropdown(pet, btn);

      });

    });



    petsList.querySelectorAll('[data-delete]').forEach((btn) => {

      btn.addEventListener('click', async () => {

        const ok = await showConfirm('Remove record for "' + btn.dataset.name + '"? This cannot be undone.', 'Delete stray?');

        if (!ok) return;

        const res = await apiFetch(API_BASE + 'pets.php', {

          method: 'POST',

          body: JSON.stringify({ action: 'delete', id: parseInt(btn.dataset.delete, 10) }),

        });

        if (res.success) {

          showToast(res.message, 'success');

          loadPets();

        } else showToast(res.message, 'error');

      });

    });



    applyFilters();

  }



  async function loadPets() {

    showLoader(true);

    const data = await apiFetch(API_BASE + 'pets.php');

    showLoader(false);

    if (!data.success) {

      showToast(data.message || 'Failed to load pets', 'error');

      return;

    }

    allPets = data.pets || [];

    renderTable();

  }



  form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const fd = new FormData(form);
    fd.append('action', editingPetId ? 'update' : 'create');
    if (editingPetId) fd.append('id', String(editingPetId));

    showLoader(true);
    const res = await apiUpload(API_BASE + 'pets.php', fd);
    showLoader(false);

    if (res.success) {
      showToast(res.message, 'success');
      closeModal();
      loadPets();
    } else {
      showToast(res.message || 'Could not save', 'error');
    }

  });



  await loadPets();

});





