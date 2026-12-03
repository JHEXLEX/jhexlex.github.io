const centerExpandedCard = (card) => {
  window.requestAnimationFrame(() => {
    const stage = card.closest('.portfolio-stage');
    const stageStyle = stage ? window.getComputedStyle(stage) : null;
    const stageCanScroll = stage && ['auto', 'scroll'].includes(stageStyle.overflowY) && stage.scrollHeight > stage.clientHeight + 1;
    if (stageCanScroll) {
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
const closeOtherCards = (selected) => {
  document.querySelectorAll('.interactive-project[aria-expanded="true"], .published-game[aria-expanded="true"]').forEach((card) => {
    if (card === selected) return;
    card.setAttribute('aria-expanded', 'false');
    if (document.activeElement === card) card.blur();
  });
};
const centerAfterReveal = (card) => {
  centerExpandedCard(card);
  const panel = card.querySelector('.feature-copy, .showcase-copy, .published-copy');
  if (!panel) return;
  const onRevealEnd = (event) => {
    if (event.target !== panel || !['opacity', 'clip-path', 'max-height'].includes(event.propertyName)) return;
    panel.removeEventListener('transitionend', onRevealEnd);
    if (card.getAttribute('aria-expanded') === 'true') centerExpandedCard(card);
  };
  panel.addEventListener('transitionend', onRevealEnd);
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
    if (isExpanded) {
      project.setAttribute('aria-expanded', 'false');
      return;
    }
    closeOtherCards(project);
    project.setAttribute('aria-expanded', 'true');
    project.focus({ preventScroll: true });
    centerAfterReveal(project);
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

document.querySelectorAll('.solar-photo-gallery').forEach((gallery) => {
  const mainImage = gallery.querySelector('.solar-main-image');
  const dots = [...gallery.querySelectorAll('.solar-dot')];
  const previous = gallery.querySelector('.solar-prev');
  const next = gallery.querySelector('.solar-next');
  if (!mainImage || !dots.length) return;
  let activeIndex = Math.max(0, dots.findIndex((dot) => dot.classList.contains('active')));
  const showSlide = (index) => {
    activeIndex = (index + dots.length) % dots.length;
    const activeDot = dots[activeIndex];
    mainImage.src = activeDot.dataset.image;
    mainImage.alt = activeDot.dataset.alt;
    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-current', String(isActive));
    });
  };
  previous?.addEventListener('click', () => showSlide(activeIndex - 1));
  next?.addEventListener('click', () => showSlide(activeIndex + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
});

document.querySelectorAll('.published-game').forEach((game) => {
  const toggleDetails = () => {
    const isExpanded = game.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      game.setAttribute('aria-expanded', 'false');
      return;
    }
    closeOtherCards(game);
    game.setAttribute('aria-expanded', 'true');
    game.focus({ preventScroll: true });
    centerAfterReveal(game);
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
const portfolioStages = document.querySelectorAll('.detail-page main > .portfolio-stage');
if (portfolioStages.length > 1) {
  let transitionFrame = 0;
  const updatePortfolioFade = () => {
    transitionFrame = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerHeight = document.querySelector('.detail-page .topbar')?.getBoundingClientRect().height ?? 0;
    const viewportHeight = Math.max(1, window.innerHeight - headerHeight);
    portfolioStages.forEach((stage, index) => {
      let opacity = 1;
      if (!reducedMotion) {
        if (document.body.classList.contains('game-page')) {
          const bounds = stage.getBoundingClientRect();
          const viewportTop = headerHeight;
          const viewportBottom = window.innerHeight;
          const fadeSpan = viewportHeight * 0.3;
          if (bounds.bottom <= viewportTop || bounds.top >= viewportBottom) {
            opacity = 0;
          } else {
            if (bounds.bottom < viewportTop + fadeSpan) {
              opacity = Math.min(opacity, (bounds.bottom - viewportTop) / fadeSpan);
            }
            if (bounds.top > viewportBottom - fadeSpan) {
              opacity = Math.min(opacity, (viewportBottom - bounds.top) / fadeSpan);
            }
          }
        } else {
          const stageHeight = Math.max(1, window.innerHeight - headerHeight);
          const relativePosition = window.scrollY - index * stageHeight;
          if (relativePosition >= stageHeight * 0.35) {
            opacity = 1 - (relativePosition - stageHeight * 0.35) / (stageHeight * 0.3);
          } else if (relativePosition <= -stageHeight * 0.35) {
            opacity = 1 - (-relativePosition - stageHeight * 0.35) / (stageHeight * 0.3);
          }
        }
        opacity = Math.max(0, Math.min(1, opacity));
      }
      stage.style.opacity = String(opacity);
      stage.style.filter = reducedMotion ? 'none' : 'brightness(' + (0.48 + opacity * 0.52) + ')';
      stage.style.transform = reducedMotion ? 'none' : 'scale(' + (0.985 + opacity * 0.015) + ')';
    });
  };
  const schedulePortfolioFade = () => {
    if (!transitionFrame) transitionFrame = window.requestAnimationFrame(updatePortfolioFade);
  };
  window.addEventListener('scroll', schedulePortfolioFade, { passive: true });
  window.addEventListener('resize', schedulePortfolioFade);
  updatePortfolioFade();
}