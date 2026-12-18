import styles from './Promotions.module.scss';

const PROMOS = [
  {
    badge: 'VÉ MÁY BAY',
    title: 'Giảm đến 250.000đ đường bay nội địa',
    desc: 'Áp dụng cho đơn tối thiểu 1.500.000đ đặt trước 31/12/2026.',
    code: 'BAYRE250',
    theme: 'blue'
  },
  {
    badge: 'KHÁCH SẠN',
    title: 'Ưu đãi 20% nghỉ dưỡng cuối tuần',
    desc: 'Dành cho khách sạn 4-5 sao tại Đà Nẵng, Phú Quốc, Nha Trang.',
    code: 'STAY20',
    theme: 'orange'
  },
  {
    badge: 'THÀNH VIÊN MỚI',
    title: 'Tặng ngay 100.000đ lần đầu đặt vé',
    desc: 'Đăng ký tài khoản để nhận mã giảm giá trực tiếp.',
    code: 'HELLO100',
    theme: 'green'
  }
];

export function Promotions() {
  const element = document.createElement('section');
  element.id = 'promotions';
  element.className = styles['promotions'];

  const cardsHtml = PROMOS.map(
    (promo) => `
      <article class="${styles['promotions__card']} ${styles[`promotions__card--${promo.theme}`]}">
        <div>
          <span class="${styles['promotions__badge']}">${promo.badge}</span>
          <h3 class="${styles['promotions__card-title']}">${promo.title}</h3>
          <p class="${styles['promotions__card-desc']}">${promo.desc}</p>
        </div>
        <div class="${styles['promotions__code-row']}">
          <span class="${styles['promotions__code']}">${promo.code}</span>
          <button type="button" class="${styles['promotions__copy-btn']}" data-code="${promo.code}">
            Sao chép
          </button>
        </div>
      </article>
    `
  ).join('');

  element.innerHTML = `
    <div class="${styles['promotions__container']}">
      <div class="${styles['promotions__header']}">
        <h2 class="${styles['promotions__title']}">Khuyến mãi nổi bật</h2>
      </div>
      <div class="${styles['promotions__grid']}">
        ${cardsHtml}
      </div>
    </div>
  `;

  element.querySelectorAll('[data-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.code;
      navigator.clipboard?.writeText(code).catch(() => {});
      window.showToast(`Đã sao chép mã giảm giá: ${code}`);
    });
  });

  return element;
}