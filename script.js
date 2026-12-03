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