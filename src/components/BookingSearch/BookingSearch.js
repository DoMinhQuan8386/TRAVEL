import styles from './BookingSearch.module.scss';

export function BookingSearch() {
  const element = document.createElement('section');
  element.className = styles['booking'];

  let activeTab = 'flight';

  const renderFormFields = () => {
    if (activeTab === 'flight') {
      return `
        <div class="${styles['booking__field']}">
          <label class="${styles['booking__label']}" for="flight-from">Từ</label>
          <input class="${styles['booking__input']}" id="flight-from" name="from" type="text" placeholder="TP. Hồ Chí Minh (SGN)" required />
        </div>
        <div class="${styles['booking__field']}">
          <label class="${styles['booking__label']}" for="flight-to">Đến</label>
          <input class="${styles['booking__input']}" id="flight-to" name="to" type="text" placeholder="Hà Nội (HAN)" required />
        </div>
        <div class="${styles['booking__field']}">
          <label class="${styles['booking__label']}" for="flight-date">Ngày đi</label>
          <input class="${styles['booking__input']}" id="flight-date" name="date" type="date" required />
        </div>
        <div class="${styles['booking__field']}">
          <label class="${styles['booking__label']}" for="flight-passengers">Hành khách</label>
          <input class="${styles['booking__input']}" id="flight-passengers" name="passengers" type="number" min="1" max="9" value="1" required />
        </div>
      `;
    }

    return `
      <div class="${styles['booking__field']}">
        <label class="${styles['booking__label']}" for="hotel-city">Thành phố, địa điểm</label>
        <input class="${styles['booking__input']}" id="hotel-city" name="city" type="text" placeholder="Đà Nẵng, Phú Quốc..." required />
      </div>
      <div class="${styles['booking__field']}">
        <label class="${styles['booking__label']}" for="hotel-checkin">Nhận phòng</label>
        <input class="${styles['booking__input']}" id="hotel-checkin" name="checkin" type="date" required />
      </div>
      <div class="${styles['booking__field']}">
        <label class="${styles['booking__label']}" for="hotel-checkout">Trả phòng</label>
        <input class="${styles['booking__input']}" id="hotel-checkout" name="checkout" type="date" required />
      </div>
      <div class="${styles['booking__field']}">
        <label class="${styles['booking__label']}" for="hotel-guests">Khách &amp; Phòng</label>
        <input class="${styles['booking__input']}" id="hotel-guests" name="guests" type="number" min="1" max="10" value="2" required />
      </div>
    `;
  };

  element.innerHTML = `
    <div class="${styles['booking__container']}">
      <div class="${styles['booking__card']}">
        <div class="${styles['booking__tabs']}">
          <button type="button" class="${styles['booking__tab']} ${styles['booking__tab--active']}" data-tab="flight">
            Vé máy bay
          </button>
          <button type="button" class="${styles['booking__tab']}" data-tab="hotel">
            Khách sạn
          </button>
        </div>
        <div class="${styles['booking__body']}">
          <form class="${styles['booking__form']}" novalidate>
            ${renderFormFields()}
            <button type="submit" class="${styles['booking__submit']}">Tìm kiếm</button>
          </form>
          <p class="${styles['booking__error']}" role="alert"></p>
        </div>
      </div>
    </div>
  `;

  const tabs = element.querySelectorAll(`.${styles['booking__tab']}`);
  const form = element.querySelector(`.${styles['booking__form']}`);
  const errorEl = element.querySelector(`.${styles['booking__error']}`);

  tabs.forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      activeTab = tabBtn.dataset.tab;
      tabs.forEach((b) => b.classList.remove(styles['booking__tab--active']));
      tabBtn.classList.add(styles['booking__tab--active']);
      form.innerHTML = `${renderFormFields()}<button type="submit" class="${styles['booking__submit']}">Tìm kiếm</button>`;
      errorEl.classList.remove(styles['booking__error--visible']);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    errorEl.classList.remove(styles['booking__error--visible']);

    if (activeTab === 'flight') {
      const from = formData.get('from').trim();
      const to = formData.get('to').trim();
      const date = formData.get('date');
      const passengers = Number(formData.get('passengers'));

      if (!from || !to || !date) {
        errorEl.textContent = 'Vui lòng nhập đầy đủ điểm đi, điểm đến và ngày bay.';
        errorEl.classList.add(styles['booking__error--visible']);
        return;
      }
      if (from.toLowerCase() === to.toLowerCase()) {
        errorEl.textContent = 'Điểm đi và điểm đến không được trùng nhau.';
        errorEl.classList.add(styles['booking__error--visible']);
        return;
      }
      if (passengers < 1) {
        errorEl.textContent = 'Số lượng hành khách phải lớn hơn 0.';
        errorEl.classList.add(styles['booking__error--visible']);
        return;
      }
      window.showToast(`Đang tìm chuyến bay từ ${from} đến ${to} ngày ${date} (${passengers} khách).`);
    } else {
      const city = formData.get('city').trim();
      const checkin = formData.get('checkin');
      const checkout = formData.get('checkout');
      const guests = Number(formData.get('guests'));

      if (!city || !checkin || !checkout) {
        errorEl.textContent = 'Vui lòng nhập địa điểm, ngày nhận phòng và ngày trả phòng.';
        errorEl.classList.add(styles['booking__error--visible']);
        return;
      }
      if (new Date(checkout) <= new Date(checkin)) {
        errorEl.textContent = 'Ngày trả phòng phải sau ngày nhận phòng.';
        errorEl.classList.add(styles['booking__error--visible']);
        return;
      }
      window.showToast(`Đang tìm khách sạn tại ${city} từ ${checkin} đến ${checkout} (${guests} khách).`);
    }
  });

  return element;
}