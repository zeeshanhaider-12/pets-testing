document.addEventListener('DOMContentLoaded', async () => {
  await initAppPage('medical.html', 'Medical Ward', 'Critical, sick, and in-treatment cases');

  const data = await apiFetch(API_BASE + 'analytics.php');
  if (!data.success) {
    showToast(data.message || 'Failed to load medical data', 'error');
    return;
  }

  const list = data.medical_emergency || [];
  const counts = { Critical: 0, Sick: 0, 'In Treatment': 0 };

  list.forEach((p) => {
    const s = p.status || '';
    if (counts[s] !== undefined) counts[s]++;
  });

  document.getElementById('medical-stats').innerHTML = `
    <div class="card stat-card">
      <p class="stat-label">Total Cases</p>
      <p class="stat-value">${list.length}</p>
      <p class="stat-hint" style="color:#d32f2f">Active medical roster</p>
    </div>
    <div class="card stat-card">
      <p class="stat-label">Critical</p>
      <p class="stat-value">${counts.Critical}</p>
      <p class="stat-hint" style="color:#d32f2f">Urgent priority</p>
    </div>
    <div class="card stat-card">
      <p class="stat-label">Sick</p>
      <p class="stat-value">${counts.Sick}</p>
      <p class="stat-hint" style="color:#e65100">Needs monitoring</p>
    </div>
    <div class="card stat-card">
      <p class="stat-label">In Treatment</p>
      <p class="stat-value">${counts['In Treatment']}</p>
      <p class="stat-hint" style="color:#7b1fa2">Under vet care</p>
    </div>`;

  const board = document.getElementById('triage-board');
  const columns = [
    { key: 'Critical', title: 'Critical', cls: 'triage-col-critical' },
    { key: 'Sick', title: 'Sick', cls: 'triage-col-sick' },
    { key: 'In Treatment', title: 'In Treatment', cls: 'triage-col-treatment' },
  ];

  const grouped = { Critical: [], Sick: [], 'In Treatment': [] };
  list.forEach((p) => {
    const col = grouped[p.status] ? p.status : 'In Treatment';
    if (!grouped[col]) grouped[col] = [];
    grouped[col].push(p);
  });

  if (!list.length) {
    board.innerHTML = '<div class="card empty-state">No medical cases right now. Mark a stray as Critical or Sick in Manage Strays.</div>';
    return;
  }

  board.innerHTML = columns.map((col) => {
    const pets = grouped[col.key] || [];
    return `
      <div class="triage-col ${col.cls}">
        <div class="triage-col-head">
          <h4>${col.title}</h4>
          <span class="triage-count">${pets.length}</span>
        </div>
        <div class="triage-cards">
          ${pets.length ? pets.map((p) => `
            <article class="card triage-card" data-id="${p.id}">
              <img class="triage-card-img" src="${petImageUrl(p)}" alt="" loading="lazy"
                onerror="this.onerror=null;this.src='${PET_PLACEHOLDER_IMAGES.Dog}'">
              <h5>${escapeHtml(p.name)}</h5>
              <p>${escapeHtml(p.breed)}</p>
              <p>${escapeHtml(p.location)}</p>
            </article>`).join('') : '<p class="empty-state" style="padding:1rem;font-size:0.8rem">No cases</p>'}
        </div>
      </div>`;
  }).join('');

  board.querySelectorAll('.triage-card').forEach((card) => {
    card.addEventListener('click', () => {
      const pet = list.find((p) => String(p.id) === card.dataset.id);
      if (pet) openPetView(pet);
    });
  });
});

