document.addEventListener('DOMContentLoaded', async () => {
  await initAppPage('dashboard.html', 'Command Center', 'Live overview of rescue operations');

  const data = await apiFetch(API_BASE + 'dashboard.php');
  if (!data.success) {
    showToast(data.message || 'Failed to load dashboard', 'error');
    return;
  }

  const hints = {
    total_rescued: { hint: 'Animals saved to date', color: '#3d706e' },
    available: { hint: 'Ready for adoption', color: '#2e7d32' },
    adopted: { hint: 'Found forever homes', color: '#1565c0' },
    critical_cases: { hint: 'Sick or injured', color: '#d32f2f' },
  };

  const labels = {
    total_rescued: 'Total Rescued',
    available: 'Available',
    adopted: 'Adopted',
    critical_cases: 'Critical Cases',
  };

  const grid = document.getElementById('stats-grid');
  grid.innerHTML = Object.keys(data.stats).map((key) => {
    const meta = hints[key] || { hint: '', color: '#3d706e' };
    return `
      <div class="card stat-card">
        <p class="stat-label">${labels[key] || key}</p>
        <p class="stat-value">${data.stats[key]}</p>
        <p class="stat-hint" style="color:${meta.color}">${meta.hint}</p>
      </div>`;
  }).join('');

  const feed = document.getElementById('recent-feed');
  if (!data.recent.length) {
    feed.innerHTML = '<div class="card empty-state">No rescues yet. <a href="manage-pets.html">Register first stray</a></div>';
    return;
  }

  feed.innerHTML = data.recent.map((pet, index) => {
    const img = petImageUrl(pet);
    const isLast = index === data.recent.length - 1;
    return `
    <article class="timeline-item" data-pet-id="${pet.id}" role="button" tabindex="0" title="View details">
      <div class="timeline-marker">
        <span class="timeline-dot"></span>
        ${isLast ? '' : '<span class="timeline-line"></span>'}
      </div>
      <div class="timeline-card card">
        <img class="timeline-thumb" src="${img}" alt="${escapeHtml(pet.name)}" loading="lazy"
          onerror="this.onerror=null;this.src='${PET_PLACEHOLDER_IMAGES.Dog}'">
        <div class="timeline-content">
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:0.35rem">
            ${typeBadge(pet.type)} ${statusBadge(pet.status)}
          </div>
          <h3>${escapeHtml(pet.name)}</h3>
          <p class="timeline-meta">${escapeHtml(pet.breed)} Â· Age ${pet.age} Â· ${escapeHtml(pet.location)}</p>
          <p class="timeline-meta">${escapeHtml(truncateText(pet.description, 90) || 'Assessment in progress.')}</p>
          <p class="timeline-time"><span class="timestamp-label">Rescued</span> ${formatDate(pet.created_at)}</p>
        </div>
      </div>
    </article>`;
  }).join('');

  feed.querySelectorAll('.timeline-item').forEach((item) => {
    const open = () => {
      const pet = data.recent.find((p) => String(p.id) === item.dataset.petId);
      if (pet) openPetView(pet);
    };
    item.addEventListener('click', open);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
});

