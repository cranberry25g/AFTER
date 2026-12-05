
(() => {
  const grid = document.getElementById('memberGrid');
  const search = document.getElementById('memberSearch');
  const filter = document.getElementById('memberFilter');
  const positionFilter = document.getElementById('memberPositionFilter');
  const modal = document.getElementById('memberModal');
  const members = window.AFTER_MEMBERS || [];

  const modalImage = document.getElementById('modalImage');
  const modalImageFallback = document.getElementById('modalImageFallback');

  // HTML 특수문자 처리
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  // 캐릭터 카드 생성
  function createCard(m) {
    const card = document.createElement('article');

    card.className = 'member-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${m.name} 프로필 보기`);

    const imageWrap = document.createElement('div');
    imageWrap.className = 'member-image-wrap';

    if (m.image) {
      const img = document.createElement('img');
      img.className = 'member-image';
      img.src = m.image;
      img.alt = `${m.name} 프로필 이미지`;
      img.loading = 'lazy';

      img.onerror = () => {
        img.remove();
        imageWrap.classList.add('no-image');
        imageWrap.innerHTML = '<span>AFTER</span><small>MEMBER PROFILE</small>';
      };

      imageWrap.appendChild(img);
    } else {
      imageWrap.classList.add('no-image');
      imageWrap.innerHTML = '<span>AFTER</span><small>MEMBER PROFILE</small>';
    }

    const info = document.createElement('div');
    info.className = 'member-card-info';

    info.innerHTML = `
      <span class="member-label">${escapeHTML(m.tag || 'AFTER MEMBER')}</span>
      <h3>${escapeHTML(m.name || '')}</h3>
      <p>${escapeHTML(m.role || '')}</p>
      <span class="member-arrow">↗</span>
    `;

    card.appendChild(imageWrap);
    card.appendChild(info);

    card.addEventListener('click', () => openMember(m));

    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMember(m);
      }
    });

    return card;
  }

  // 멤버 목록 렌더링
  function render() {
    if (!grid) return;

    const term = search ? search.value.trim().toLowerCase() : '';
    const selected = filter ? filter.value : 'all';
    const selectedPosition = positionFilter
  ? positionFilter.value
  : 'all';

    
const list = members.filter(m => {
  const text = [
    m.name,
    m.role,
    m.bio,
    m.purpose,
    m.tag,
    m.position
  ].join(' ').toLowerCase();

  const tag = String(m.tag || '').toLowerCase();
  const position = String(m.position || '').toLowerCase();

  return (
    (!term || text.includes(term)) &&
    (selected === 'all' || tag === selected) &&
    (selectedPosition === 'all' || position === selectedPosition)
  );
});


    grid.innerHTML = '';

    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">검색 결과가 없습니다.</div>';
      return;
    }

    list.forEach(m => {
      grid.appendChild(createCard(m));
    });
  }

  // 상세 프로필 열기
  function openMember(m) {
    document.getElementById('modalTag').textContent =
      m.tag || 'AFTER MEMBER';

    document.getElementById('modalName').textContent =
      m.name || '';

    document.getElementById('modalMeta').textContent = [
      m.age ? `${m.age} YEARS OLD` : '',
      m.role || ''
    ].filter(Boolean).join('  ·  ');

    document.getElementById('modalBio').textContent =
      m.bio || '';

    document.getElementById('modalPurpose').textContent =
      m.purpose || '';

    // 상세 프로필 이미지
    if (m.image) {
      modalImage.src = m.image;
      modalImage.alt = `${m.name || 'AFTER MEMBER'} 프로필 이미지`;
      modalImage.style.display = 'block';
      modalImageFallback.style.display = 'none';

      modalImage.onerror = () => {
        modalImage.style.display = 'none';
        modalImageFallback.style.display = 'flex';
      };
    } else {
      modalImage.removeAttribute('src');
      modalImage.style.display = 'none';
      modalImageFallback.style.display = 'flex';
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // 상세 프로필 닫기
  function closeModal() {
    if (!modal) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // 검색 및 필터
  if (search) search.addEventListener('input', render);
  if (filter) filter.addEventListener('change', render);
  if (positionFilter) positionFilter.addEventListener('change', render);

  // 모달 닫기
  if (modal) {
    modal.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', closeModal);
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeModal();
    }
  });

  // 모바일 메뉴
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  render();
})();
