import styles from './Header.module.scss';

export function Header() {
  const element = document.createElement('header');
  element.className = styles['header'];

  element.innerHTML = `
    <div class="${styles['header__container']}">
      <a href="#" class="${styles['header__logo']}">
        <span class="${styles['header__logo-icon']}">T</span>
        <span>traveloka</span>
      </a>

      <nav class="${styles['header__nav']}">
        <a href="#promotions" class="${styles['header__nav-link']}">Khuyến mãi</a>
        <a href="#destinations" class="${styles['header__nav-link']}">Điểm đến</a>
        <a href="#hotels" class="${styles['header__nav-link']}">Khách sạn</a>
        <a href="#why" class="${styles['header__nav-link']}">Vì sao chọn chúng tôi</a>
      </nav>

      <div class="${styles['header__actions']}">
        <button type="button" class="${styles['header__btn']} ${styles['header__btn--login']}" data-action="login">
          Đăng nhập
        </button>
        <button type="button" class="${styles['header__btn']} ${styles['header__btn--register']}" data-action="register">
          Đăng ký
        </button>
      </div>

      <button type="button" class="${styles['header__menu-toggle']}" aria-label="Mở menu" aria-expanded="false">
        <span class="${styles['header__menu-bar']}"></span>
        <span class="${styles['header__menu-bar']}"></span>
        <span class="${styles['header__menu-bar']}"></span>
      </button>
    </div>

    <div class="${styles['header__mobile-menu']}">
      <a href="#promotions" class="${styles['header__mobile-link']}">Khuyến mãi</a>
      <a href="#destinations" class="${styles['header__mobile-link']}">Điểm đến</a>
      <a href="#hotels" class="${styles['header__mobile-link']}">Khách sạn</a>
      <a href="#why" class="${styles['header__mobile-link']}">Vì sao chọn chúng tôi</a>
      <div class="${styles['header__mobile-actions']}">
        <button type="button" class="${styles['header__btn']} ${styles['header__btn--login']}" data-action="login">
          Đăng nhập
        </button>
        <button type="button" class="${styles['header__btn']} ${styles['header__btn--register']}" data-action="register">
          Đăng ký
        </button>
      </div>
    </div>
  `;

  const toggleBtn = element.querySelector(`.${styles['header__menu-toggle']}`);
  const mobileMenu = element.querySelector(`.${styles['header__mobile-menu']}`);

  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle(styles['header__mobile-menu--open']);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove(styles['header__mobile-menu--open']);
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  element.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action === 'login' ? 'Đăng nhập' : 'Đăng ký';
      window.showToast(`Chức năng ${action} đang ở chế độ mô phỏng học tập.`);
    });
  });

  return element;
}