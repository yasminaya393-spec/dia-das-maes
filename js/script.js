const searchInput = document.querySelector('#search-input');
const searchButton = document.querySelector('#search-button');
const themeToggle = document.querySelector('#theme-toggle');
const quoteButton = document.querySelector('#quote-button');
const quoteText = document.querySelector('#quote-text');
const secondaryItems = document.querySelectorAll('.secondary-nav div');
const primaryButtons = document.querySelectorAll('.primary-nav button');
const modal = document.querySelector('#image-modal');
const modalImage = modal.querySelector('img');
const modalCaption = modal.querySelector('.modal-caption');
const modalClose = modal.querySelector('.modal-close');
const toast = document.querySelector('#toast');
const galleryImages = document.querySelectorAll('.gallery-img');

const quotes = [
    'Seu amor transforma cada dia em um momento mágico.',
    'Obrigada por ser luz, carinho e inspiração.',
    'Sua força e delicadeza são o melhor presente da vida.',
    'Hoje celebramos quem faz a família mais feliz.',
    'Seu sorriso constrói memórias que eu guardo para sempre.'
];

const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toast.hideTimer);
    toast.hideTimer = window.setTimeout(() => {
        toast.classList.remove('visible');
    }, 2500);
};

const filterSecondaryNav = () => {
    const query = searchInput.value.trim().toLowerCase();
    let found = false;

    secondaryItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const match = text.includes(query) && query.length > 0;
        item.classList.toggle('highlight', match);

        if (match) {
            found = true;
        }
    });

    if (!query) {
        secondaryItems.forEach((item) => item.classList.remove('highlight'));
        showToast('Digite algo para buscar e ver os destaques.');
        return;
    }

    if (found) {
        showToast('Resultados encontrados!');
    } else {
        showToast('Nenhum resultado encontrado.');
    }
};

const updateTheme = () => {
    const isDark = document.body.classList.toggle('theme-dark');
    themeToggle.textContent = isDark ? 'Modo claro' : 'Modo escuro';
    showToast(isDark ? 'Modo noturno ativado' : 'Modo claro ativado');
};

const showQuote = () => {
    const text = quotes[Math.floor(Math.random() * quotes.length)];
    quoteText.textContent = text;
    showToast('Mensagem especial gerada!');
};

const openImageModal = (image) => {
    modalImage.src = image.src;
    modalImage.alt = image.alt || 'Imagem ampliada';
    modalCaption.textContent = image.alt || 'Toque para expandir.';
    modal.classList.add('visible');
};

searchButton.addEventListener('click', filterSecondaryNav);
searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        filterSecondaryNav();
    }
});

themeToggle.addEventListener('click', updateTheme);
quoteButton.addEventListener('click', showQuote);

primaryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        showToast(`Você escolheu: ${button.textContent}`);
    });
});

galleryImages.forEach((image) => {
    image.addEventListener('click', () => openImageModal(image));
});

modalClose.addEventListener('click', () => modal.classList.remove('visible'));
modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('visible');
    }
});
