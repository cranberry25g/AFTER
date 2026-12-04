(() => {
  const grid = document.getElementById('memberGrid');
  const search = document.getElementById('memberSearch');
  const filter = document.getElementById('memberFilter');
  const modal = document.getElementById('memberModal');
  const members = window.AFTER_MEMBERS || [];

  function render() {
    const term = search.value.trim().toLowerCase();
    const selected = filter.value;
    const list = members.filter(m => {
      const text = [m.name, m.role, m.bio, m.purpose, m.tag].join(' ').toLowerCase();
      return (!term || text.includes(term)) && (selected === 'all' || m.tag.toLowerCase() === selected);
    });
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">검색 결과가 없습니다.</div>';
      return;
    }
    list.forEach(m => {
      const card = document.createElement('article');
      card.className = 'member-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${m.name} 프로필 보기`);
      card.innerHTML = `<span class="member-label">${escapeHTML(m.tag || 'AFTER MEMBER')}</span><h3>${escapeHTML(m.name)}</h3><p>${escapeHTML(m.role || '')}</p><span class="member-arrow">↗</span>`;
      card.addEventListener('click', () => openMember(m));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMember(m); } });
      grid.appendChild(card);
    });
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function openMember(m) {
    document.getElementById('modalTag').textContent = m.tag || 'AFTER MEMBER';
    document.getElementById('modalName').textContent = m.name || '';
    document.getElementById('modalMeta').textContent = [m.age ? `${m.age} YEARS OLD` : '', m.role || ''].filter(Boolean).join('  ·  ');
    document.getElementById('modalBio').textContent = m.bio || '';
    document.getElementById('modalPurpose').textContent = m.purpose || '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  search.addEventListener('input', render);
  filter.addEventListener('change', render);
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
  render();
})();
