document.addEventListener('DOMContentLoaded', async () => {
  await initAppPage('data-display.html', 'Roster Analytics', 'Category breakdown, medical roster, and success logs');

  const data = await apiFetch(API_BASE + 'analytics.php');
  if (!data.success) {
    showToast(data.message || 'Failed to load analytics', 'error');
    return;
  }

  const emergency = data.medical_emergency || data.critical || [];
  const pct = data.category_pct || { dog: 0, cat: 0, rabbit: 0, other: 0 };
  const by = data.by_type || {};
  const total = Math.max(1, (by.Dog || 0) + (by.Cat || 0) + (by.Rabbit || 0) + (by.Other || 0));

  const categoryMeters = [
    { badge: 'badge-dog', label: 'Dogs', count: by.Dog || 0, fill: 'meter-dog', p: pct.dog || 0 },
    { badge: 'badge-cat', label: 'Cats', count: by.Cat || 0, fill: 'meter-cat', p: pct.cat || 0 },
    { badge: 'badge-rabbit', label: 'Rabbits', count: by.Rabbit || 0, fill: 'meter-rabbit', p: pct.rabbit || 0 },
    { badge: 'badge-other', label: 'Other', count: by.Other || 0, fill: 'meter-other', p: pct.other || 0 },
  ];

  document.getElementById('category-meters').innerHTML = categoryMeters.map((row, i) => `
    <div class="meter-row"${i ? ' style="margin-top:1rem"' : ''}>
      <div class="meter-label"><span class="badge ${row.badge}">${row.label}</span><span class="meter-count">${row.count} animals</span></div>
      <div class="meter-track"><div class="meter-fill ${row.fill}" style="width:${row.p}%"></div></div>
      <div class="meter-pct">${row.p}%</div>
    </div>
  `).join('') + `<p class="meter-note">Share of all rescues by type (${total} total)</p>`;


  const typeMeta = [
    { key: 'Dog', label: 'Dogs', cls: 'dog' },
    { key: 'Cat', label: 'Cats', cls: 'cat' },
    { key: 'Rabbit', label: 'Rabbits', cls: 'rabbit' },
    { key: 'Other', label: 'Other', cls: 'other' },
  ];

  document.getElementById('type-grid').innerHTML = typeMeta.map((t) => {
    const count = by[t.key] || 0;
    const p = Math.round((count / total) * 100);
    return `
      <div class="card type-donut-card ${t.cls}">
        <div class="type-donut-ring">${count}</div>
        <p style="margin:0;font-weight:600">${t.label}</p>
        <p style="margin:0.25rem 0 0;font-size:0.8rem;color:var(--muted)">${p}% of all rescues</p>
      </div>`;
  }).join('');

  const emergencyStack = document.getElementById('emergency-stack');
  if (!emergency.length) {
    emergencyStack.innerHTML = '<div class="card empty-state">No sick or injured cases right now.</div>';
  } else {
    emergencyStack.innerHTML = emergency.map((p) => `
      <article class="alert-card card" data-id="${p.id}" role="button" tabindex="0">
        <img class="alert-card-img" src="${petImageUrl(p)}" alt="" loading="lazy"
          onerror="this.onerror=null;this.src='${PET_PLACEHOLDER_IMAGES.Dog}'">
        <div class="alert-card-body">
          <h4>${escapeHtml(p.name)}</h4>
          <p class="alert-card-meta">${escapeHtml(p.breed)} &middot; ${escapeHtml(p.location)}</p>
          <p class="alert-card-meta">${statusBadge(p.status)}</p>
        </div>
        <div class="alert-card-side">
          <p>${escapeHtml(p.contact_info)}</p>
        </div>
      </article>`).join('');

    emergencyStack.querySelectorAll('.alert-card').forEach((card) => {
      card.addEventListener('click', () => {
        const pet = emergency.find((x) => String(x.id) === card.dataset.id);
        if (pet) openPetView(pet);
      });
    });
  }

  const successGallery = document.getElementById('success-gallery');
  if (!data.adopted.length) {
    successGallery.innerHTML = '<div class="card empty-state">No success logs yet.</div>';
  } else {
    successGallery.innerHTML = data.adopted.map((p) => `
      <article class="success-card card" data-id="${p.id}" role="button" tabindex="0">
        <span class="success-badge">&#10003; Adopted</span>
        <img class="success-card-img" src="${petImageUrl(p)}" alt="${escapeHtml(p.name)}" loading="lazy"
          onerror="this.onerror=null;this.src='${PET_PLACEHOLDER_IMAGES.Dog}'">
        <div class="success-card-body">
          <h4>${escapeHtml(p.name)}</h4>
          <p>${escapeHtml(p.breed)} &middot; ${escapeHtml(p.type)}</p>
          <p class="success-date">${formatDateShort(p.created_at)}</p>
        </div>
      </article>`).join('');

    successGallery.querySelectorAll('.success-card').forEach((card) => {
      card.addEventListener('click', () => {
        const pet = data.adopted.find((x) => String(x.id) === card.dataset.id);
        if (pet) openPetView(pet);
      });
    });
  }
});


