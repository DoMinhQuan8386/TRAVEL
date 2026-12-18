import styles from './RecommendedHotels.module.scss';

const HOTELS = [
  {
    name: 'Sala Danang Beach Hotel',
    location: 'Sơn Trà, Đà Nẵng',
    rating: '9.1/10 Tuyệt vời',
    price: '1.350.000đ / đêm',
    desc: 'Khách sạn 4 sao sát biển Mỹ Khê với hồ bơi vô cực trên tầng thượng.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Vinpearl Resort & Spa Phú Quốc',
    location: 'Gành Dầu, Phú Quốc',
    rating: '9.3/10 Xuất sắc',
    price: '2.450.000đ / đêm',
    desc: 'Khu nghỉ dưỡng 5 sao có bãi biển riêng, hồ bơi lớn và dịch vụ spa cao cấp.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Dalat Wonder Resort',
    location: 'Hồ Tuyền Lâm, Đà Lạt',
    rating: '8.9/10 Ấn tượng',
    price: '1.580.000đ / đêm',
    desc: 'Không gian villa phong cách châu Âu giữa rừng thông bên hồ Tuyền Lâm.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Meliá Hanoi Hotel',
    location: 'Hoàn Kiếm, Hà Nội',
    rating: '9.0/10 Tuyệt vời',
    price: '2.190.000đ / đêm',
    desc: 'Vị trí trung tâm thủ đô, thuận tiện di chuyển đến phố cổ và các điểm tham quan.',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80'
  }
];

export function RecommendedHotels() {
  const element = document.createElement('section');
  element.id = 'hotels';
  element.className = styles['hotels'];

  const cardsHtml = HOTELS.map(
    (hotel, index) => `
      <article class="${styles['hotels__card']}">
        <img src="${hotel.image}" alt="${hotel.name}" class="${styles['hotels__image']}" loading="lazy" />
        <div class="${styles['hotels__body']}">
          <span class="${styles['hotels__rating']}">${hotel.rating}</span>
          <h3 class="${styles['hotels__name']}">${hotel.name}</h3>
          <p class="${styles['hotels__location']}">${hotel.location}</p>
          <p class="${styles['hotels__price']}">${hotel.price}</p>
          <button type="button" class="${styles['hotels__btn']}" data-index="${index}">
            Xem chi tiết
          </button>
        </div>
      </article>
    `
  ).join('');

  element.innerHTML = `
    <div class="${styles['hotels__container']}">
      <h2 class="${styles['hotels__title']}">Khách sạn được đề xuất</h2>
      <p class="${styles['hotels__subtitle']}">Lựa chọn lưu trú có đánh giá cao và giá tốt nhất hôm nay.</p>
      <div class="${styles['hotels__grid']}">
        ${cardsHtml}
      </div>
    </div>
  `;

  element.querySelectorAll('[data-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hotel = HOTELS[Number(btn.dataset.index)];
      window.openDetailModal({
        title: hotel.name,
        subtitle: `${hotel.location} • ${hotel.rating} — ${hotel.desc}`,
        price: hotel.price,
        image: hotel.image
      });
    });
  });

  return element;
}