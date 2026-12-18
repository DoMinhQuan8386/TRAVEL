import styles from './Hero.module.scss';

export function Hero() {
  const element = document.createElement('section');
  element.className = styles['hero'];

  element.innerHTML = `
    <div class="${styles['hero__container']}">
      <span class="${styles['hero__badge']}">ĐẶT VÉ &amp; LƯU TRÚ DỄ DÀNG</span>
      <h1 class="${styles['hero__title']}">Từ Đông Nam Á Đến Thế Giới, Trong Tầm Tay Bạn</h1>
      <p class="${styles['hero__subtitle']}">
        Tìm kiếm vé máy bay, khách sạn và ưu đãi du lịch hấp dẫn mỗi ngày chỉ với vài thao tác đơn giản.
      </p>
    </div>
  `;

  return element;
}