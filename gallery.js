const works = Array.from(document.querySelectorAll('.work'));
const slider = document.querySelector('.cover-slider');
const sliderControls = document.querySelector('.slider-controls');
const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');
const caption = viewer.querySelector('figcaption');
let current = 0;
let opener;

sliderControls.hidden = false;
sliderControls.querySelectorAll('[data-slide]').forEach((button) => {
  button.addEventListener('click', () => {
    const direction = Number(button.dataset.slide);
    const step = slider.clientWidth;
    const end = slider.scrollWidth - slider.clientWidth;
    const atEdge = direction > 0 ? slider.scrollLeft >= end - 2 : slider.scrollLeft <= 2;
    const target = atEdge ? (direction > 0 ? 0 : end) : slider.scrollLeft + direction * step;
    slider.scrollTo({
      left: target,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  });
});

function showPhoto(index) {
  current = (index + works.length) % works.length;
  const work = works[current];
  photo.src = work.href;
  photo.alt = work.querySelector('img').alt;
  caption.textContent = work.querySelector('span').textContent;
}

works.forEach((work, index) => {
  work.addEventListener('click', (event) => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = work;
    showPhoto(index);
    viewer.showModal();
  });
});

viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => showPhoto(current + Number(button.dataset.step)));
});
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
viewer.addEventListener('close', () => opener?.focus());
