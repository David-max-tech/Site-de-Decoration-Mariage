// Galerie overlay
const galleryImages = document.querySelectorAll('.gallery-container img');
const overlay = document.getElementById('overlay');
const overlayImg = document.getElementById('overlay-img');
const closeBtn = document.getElementById('close');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        overlay.style.display = 'flex';
        overlayImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
});

// Fermer overlay au clic en dehors de l'image
overlay.addEventListener('click', e => {
    if(e.target === overlay) overlay.style.display = 'none';
});

// Scroll buttons
const leftBtn = document.querySelector('.scroll-btn.left');
const rightBtn = document.querySelector('.scroll-btn.right');
const galleryContainer = document.querySelector('.gallery-container');

leftBtn.addEventListener('click', () => {
    galleryContainer.scrollBy({left: -200, behavior: 'smooth'});
});

rightBtn.addEventListener('click', () => {
    galleryContainer.scrollBy({left: 200, behavior: 'smooth'});
});