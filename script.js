const centerExpandedCard = (card) => {
  window.requestAnimationFrame(() => {
    const stage = card.closest('.portfolio-stage');
    if (stage) {
      const cardBounds = card.getBoundingClientRect();
      const stageBounds = stage.getBoundingClientRect();
      const target = stage.scrollTop + cardBounds.top - stageBounds.top + cardBounds.height / 2 - stage.clientHeight / 2;
      stage.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
      return;
    }
    const bounds = card.getBoundingClientRect();
    const headerHeight = document.querySelector('.detail-page .topbar')?.getBoundingClientRect().height ?? 0;
    const viewportCenter = (window.innerHeight + headerHeight) / 2;
    const target = window.scrollY + bounds.top + bounds.height / 2 - viewportCenter;
    window.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
  });
};
const translatable = document.querySelectorAll('[data-tr][data-en]');
let currentLanguage = 'tr';

document.querySelectorAll('.language').forEach((button) => {
  button.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'tr' ? 'en' : 'tr';
    document.documentElement.lang = currentLanguage;
    translatable.forEach((element) => {
      element.innerHTML = element.dataset[currentLanguage];
    });
    document.querySelectorAll('.language').forEach((languageButton) => {
      languageButton.innerHTML = `${currentLanguage === 'tr' ? 'EN' : 'TR'} <span>↗</span>`;
    });
  });
});

document.querySelectorAll('.interactive-project').forEach((project) => {
  const toggleProject = () => {
    const isExpanded = project.getAttribute('aria-expanded') === 'true';
    project.setAttribute('aria-expanded', String(!isExpanded));
    if (!isExpanded) centerExpandedCard(project);
  };

  project.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    toggleProject();
  });

  project.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleProject();
    }
  });
});

document.querySelectorAll('.solar-thumb').forEach((thumbnail) => {
  thumbnail.addEventListener('click', () => {
    const mainImage = document.querySelector('.solar-main-image');
    if (!mainImage) return;
    mainImage.src = thumbnail.dataset.image;
    mainImage.alt = thumbnail.dataset.alt;
    document.querySelectorAll('.solar-thumb').forEach((item) => item.classList.remove('active'));
    thumbnail.classList.add('active');
  });
});

document.querySelectorAll('.published-game').forEach((game) => {
  const toggleDetails = () => {
    const isExpanded = game.getAttribute('aria-expanded') === 'true';
    game.setAttribute('aria-expanded', String(!isExpanded));
    if (!isExpanded) {
      centerExpandedCard(game);
      const details = game.querySelector('.published-copy');
      details?.addEventListener('transitionend', (event) => {
        if (event.propertyName === 'max-height' && game.getAttribute('aria-expanded') === 'true') {
          centerExpandedCard(game);
        }
      }, { once: true });
    }
  };

  game.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    toggleDetails();
  });

  game.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleDetails();
    }
  });
});