/* Full-Screen Image Lightbox with Keyboard & Click Controls */

let items = [];
let currentIndex = 0;

const overlay = document.getElementById('lightbox');
const imgEl = document.getElementById('lb-img');
const captionEl = document.getElementById('lb-caption');
const counterEl = document.getElementById('lb-counter');
const prevBtn = document.getElementById('lb-prev');
const nextBtn = document.getElementById('lb-next');
const closeBtn = document.getElementById('lb-close');

function renderFrame() {
  if (!items.length) return;
  const item = items[currentIndex];
  imgEl.src = item.src;
  imgEl.alt = item.caption || '';
  captionEl.textContent = item.caption || '';
  counterEl.textContent = items.length > 1 ? `${currentIndex + 1} / ${items.length}` : '';
  prevBtn.style.display = items.length > 1 ? 'inline-flex' : 'none';
  nextBtn.style.display = items.length > 1 ? 'inline-flex' : 'none';
}

export function openLightbox(galleryItems, startIndex = 0) {
  items = galleryItems.filter((g) => g && g.src);
  if (!items.length) return;
  currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
  renderFrame();
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

export function closeLightbox() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function step(delta) {
  if (items.length < 2) return;
  currentIndex = (currentIndex + delta + items.length) % items.length;
  renderFrame();
}

export function initLightbox() {
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}
