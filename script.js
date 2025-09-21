const swiper = new Swiper('#phoneSwiper', {
  slidesPerView: 1,
  pagination: { el: '.swiper-pagination', clickable: true },
});

document.getElementById('btnPrev').onclick = () => swiper.slidePrev();
document.getElementById('btnNext').onclick = () => swiper.slideNext();

let selected = null;
const slides = document.querySelectorAll('.swiper-slide');

function addText(slideIndex, text = 'New Text') {
  const slide = slides[slideIndex];
  const txt = document.createElement('div');
  txt.className = 'slide-text';
  txt.contentEditable = true;
  txt.innerText = text;
  txt.style.left = '20px';
  txt.style.top = '20px';

  slide.appendChild(txt);

  txt.onclick = (e) => {
    e.stopPropagation();
    setSelected(txt);
  };

  enableDrag(txt);
  return txt;
}

function setSelected(el) {
  document.querySelectorAll('.slide-text').forEach(t => t.classList.remove('selected'));
  selected = el;
  if (el) el.classList.add('selected');
}

function enableDrag(el) {
  let offsetX, offsetY, dragging = false;

  el.addEventListener('mousedown', (e) => {
    dragging = true;
    offsetX = e.offsetX;
    offsetY = e.offsetY;
  });

  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const rect = el.parentElement.getBoundingClientRect();
    let x = e.clientX - rect.left - offsetX;
    let y = e.clientY - rect.top - offsetY;

    // Boundaries
    x = Math.max(0, Math.min(x, rect.width - el.offsetWidth));
    y = Math.max(0, Math.min(y, rect.height - el.offsetHeight));

    el.style.left = x + 'px';
    el.style.top = y + 'px';
  });

  document.addEventListener('mouseup', () => dragging = false);
}

document.getElementById('addTextBtn').onclick = () => {
  const index = swiper.activeIndex;
  const el = addText(index, 'New Text');
  setSelected(el);
};

document.getElementById('deleteBtn').onclick = () => {
  if (selected) {
    selected.remove();
    selected = null;
  }
};

document.getElementById('duplicateBtn').onclick = () => {
  if (selected) {
    const index = swiper.activeIndex;
    const el = addText(index, selected.innerText);
    el.style.cssText = selected.style.cssText;
    el.style.left = (parseInt(selected.style.left) + 20) + 'px';
    el.style.top = (parseInt(selected.style.top) + 20) + 'px';
    setSelected(el);
  }
};

// Controls
document.getElementById('fontFamily').onchange = (e) => {
  if (selected) selected.style.fontFamily = e.target.value;
};

document.getElementById('fontSize').onchange = (e) => {
  if (selected) selected.style.fontSize = e.target.value + 'px';
};

document.getElementById('fontColor').oninput = (e) => {
  if (selected) selected.style.color = e.target.value;
};

document.getElementById('lineHeight').oninput = (e) => {
  if (selected) selected.style.lineHeight = e.target.value;
};

document.querySelectorAll('.align-buttons button').forEach(btn => {
  btn.onclick = () => {
    if (selected) selected.style.textAlign = btn.dataset.align;
  };
});

document.getElementById('btnPrev').onclick = () => swiper.slidePrev();
document.getElementById('btnNext').onclick = () => swiper.slideNext();

addText(0, 'We invite you and your family gracious presence and blessing');
addText(1, 'Join us in celebration');
addText(2, 'Blessings to you');



