import './style/global.scss';
import { Header } from './components/header/Header.js';

const app = document.querySelector('#app');

if (!app) {
  throw new Error('Không tìm thấy phần tử #app trong index.html');
}

const toastEl = document.createElement('div');
toastEl.className = 'toast';
document.body.appendChild(toastEl);

let toastTimer;
window.showToast = (message) => {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 3200);
};

const modalBackdrop = document.createElement('div');
modalBackdrop.className = 'modal-backdrop';
modalBackdrop.innerHTML = `
  <div class="modal-box" role="dialog" aria-modal="true">
    <img class="modal-box__image" src="" alt="" />
    <div class="modal-box__body">
      <h3 class="modal-box__title"></h3>
      <p class="modal-box__subtitle"></p>
      <p class="modal-box__price"></p>
      <div class="modal-box__actions">
        <button type="button" class="modal-box__btn" data-close>Đóng</button>
        <button type="button" class="modal-box__btn modal-box__btn--primary" data-book>Chọn ngay</button>
      </div>
    </div>
  </div>
`;
document.body.appendChild(modalBackdrop);

const closeModal = () => modalBackdrop.classList.remove('is-open');

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop || e.target.hasAttribute('data-close')) {
    closeModal();
  }
});

modalBackdrop.querySelector('[data-book]').addEventListener('click', () => {
  const title = modalBackdrop.querySelector('.modal-box__title').textContent;
  closeModal();
  window.showToast(`Đã chọn "${title}" (chế độ mô phỏng).`);
});

window.openDetailModal = ({ title, subtitle, price, image }) => {
  modalBackdrop.querySelector('.modal-box__image').src = image;
  modalBackdrop.querySelector('.modal-box__image').alt = title;
  modalBackdrop.querySelector('.modal-box__title').textContent = title;
  modalBackdrop.querySelector('.modal-box__subtitle').textContent = subtitle;
  modalBackdrop.querySelector('.modal-box__price').textContent = price;
  modalBackdrop.classList.add('is-open');
};

const main = document.createElement('main');
main.className = 'container section-wrapper';
main.innerHTML = `
  <h1>Traveloka</h1>
  <p>Trang đang được khởi tạo.</p>
`;

app.append(Header(), main);