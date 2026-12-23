const DRESSES = [
  {
    id: 'sparkling-dream',
    name: 'Sparkling Dream Couture',
    category: 'sparkling',
    categoryLabel: 'Sparkling Dream',
    silhouette: 'Dáng Ballgown bồng bềnh • SS2027',
    image: 'images/sparkling-dream.jpg',
    description:
      'Thiết kế nằm trong bộ sưu tập mới Sparkling Dream với phần thân đính kết pha lê thủ công bắt sáng rực rỡ dưới ánh đèn tiệc cưới.',
    specs: [
      'Chất liệu: Tulle nhập khẩu cao cấp & pha lê đính tay',
      'Phom dáng: Công chúa bồng bềnh tôn vòng eo',
      'Dịch vụ: Thuê váy cao cấp hoặc may đo theo số đo',
    ],
    tier: 'Private Fitting • $$',
  },
  {
    id: 'signature-pastel',
    name: 'Signature Pastel Rose',
    category: 'signature',
    categoryLabel: 'Signature Dress',
    silhouette: 'Dáng Bồng A Công Chúa • Hồng Pastel',
    image: 'images/signature-pastel.jpg',
    description:
      'Mang vẻ đẹp ngọt ngào và đầy chất thơ với sắc hồng pastel dịu nhẹ, thân váy đính kết thủ công tỉ mỉ tôn lên nét thanh thoát, lãng mạn.',
    specs: [
      'Chất liệu: Vải cao cấp nhập khẩu ánh hồng pastel',
      'Phom dáng: Bồng chữ A nhẹ nhàng, dễ di chuyển',
      'Cô dâu thực tế: Thiết kế được cô dâu Việt Hà lựa chọn',
    ],
    tier: 'Signature • $$',
  },
  {
    id: 'limited-royal-lace',
    name: 'Limited Royal Lace',
    category: 'limited',
    categoryLabel: 'White Rose Limited',
    silhouette: 'Dáng Cổ Cao Tay Dài • Ren Pháp',
    image: 'images/limited-1.jpg',
    description:
      'Vẻ đẹp cổ điển quyền quý với thiết kế cổ cao tay dài phủ ren tinh xảo, phù hợp cho lễ gia tiên trang trọng hoặc tiệc cưới nhà thờ.',
    specs: [
      'Bộ sưu tập: White Rose Limited (Số lượng giới hạn)',
      'Chất liệu: Ren hoa nổi thủ công & lưới tàng hình',
      'Dịch vụ: Private 1:1 Fitting tại 398 Xã Đàn',
    ],
    tier: 'Limited Edition • $$',
  },
  {
    id: 'limited-strapless-pearl',
    name: 'Limited Strapless Pearl',
    category: 'limited',
    categoryLabel: 'White Rose Limited',
    silhouette: 'Cúp Ngực Đính Kết • Dáng Bồng',
    image: 'images/limited-2.jpg',
    description:
      'Thiết kế cúp ngực quyến rũ khoe trọn bờ vai thanh mảnh, phần corset dựng gọng chuẩn xác kết hợp đính kết ngọc trai và đá pha lê.',
    specs: [
      'Bộ sưu tập: White Rose Limited',
      'Kỹ thuật: Dựng corset siết eo tôn dáng chuẩn châu Á',
      'Phù hợp: Tiệc chính buổi tối & lễ đường sang trọng',
    ],
    tier: 'Limited Edition • $$',
  },
  {
    id: 'elegant-blush-dream',
    name: 'Elegant Blush Ruffle',
    category: 'elegant',
    categoryLabel: 'White Rose Elegant',
    silhouette: 'Cúp Ngực Xếp Tầng • Lãng Mạn',
    image: 'images/collection-2.jpg',
    description:
      'Sự kết hợp mềm mại giữa tầng vải organza xếp nếp bồng bềnh và sắc trắng kem dịu dàng, mang đến cảm giác bay bổng như mây.',
    specs: [
      'Bộ sưu tập: White Rose Elegant',
      'Chất liệu: Organza & Voan tơ mềm mại',
      'Dịch vụ: Có sẵn tại showroom & nhận đặt may theo số đo',
    ],
    tier: 'Elegant • $$',
  },
  {
    id: 'elegant-ivory-grace',
    name: 'Elegant Ivory Grace',
    category: 'elegant',
    categoryLabel: 'White Rose Elegant',
    silhouette: 'Dáng Chữ A Thanh Lịch • Tối Giản',
    image: 'images/elegant-1.jpg',
    description:
      'Thiết kế tôn vinh nét đẹp tinh giản nhưng vẫn đầy cuốn hút với đường cắt may chuẩn mực và chất liệu rủ nhẹ tự nhiên.',
    specs: [
      'Bộ sưu tập: White Rose Elegant',
      'Phong cách: Thanh lịch, hiện đại, chụp ảnh cưới & đãi tiệc',
      'Hỗ trợ: Chỉnh sửa vừa vặn hoàn toàn theo số đo cô dâu',
    ],
    tier: 'Elegant • $$',
  },
];

let currentFilter = 'all';
let wishlist = JSON.parse(localStorage.getItem('whiterose_wishlist') || '[]');
let activeModalDressId = null;
const VALID_TABS = ['home', 'story', 'collection', 'services', 'brides', 'video', 'booking'];

const VIDEOS = [
  {
    id: 'vid-forever-feeling',
    title: 'NOT JUST A WEDDING DRESS BUT A FOREVER KIND OF FEELING | SS2027',
    poster: 'images/sparkling-dream.jpg',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-sparkling-dream',
    title: 'SPARKLING DREAM | WHITE ROSE NEW COLLECTION',
    poster: 'images/sparkling-detail.jpg',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-ngoc-anh',
    title: 'CÔ DÂU NGỌC ÁNH TRONG THIẾT KẾ MINIMALIST | WHITE ROSE BRIDAL',
    poster: 'images/collection-1.jpg',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-philippines',
    title: 'NÀNG DÂU ĐẾN TỪ PHILIPPINES & 2 THIẾT KẾ RIÊNG TẠI WHITE ROSE',
    poster: 'images/limited-2.jpg',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-limited-lace',
    title: 'WHITE ROSE LIMITED | VẺ ĐẸP CỔ ĐIỂN & QUYỀN QUÝ',
    poster: 'images/limited-1.jpg',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-viet-ha',
    title: 'SIGNATURE DRESS | CÔ DÂU VIỆT HÀ TRONG NGÀY TRỌNG ĐẠI',
    poster: 'images/vietha-1.jpg',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
];

let activeVideoId = null;

function renderVideos() {
  const videoGrid = document.getElementById('videoGrid');
  if (!videoGrid) return;

  videoGrid.innerHTML = VIDEOS.map((v) => {
    const isPlaying = activeVideoId === v.id;
    return `
      <article class="video-card">
        ${
          isPlaying
            ? `
            <div class="video-inline-player">
              <img src="${v.poster}" alt="${v.title}" />
              <div class="video-player-bar">
                <span>Đang phát Lookbook Preview</span>
                <div class="video-player-actions">
                  <a href="${v.reelUrl}" target="_blank" rel="noopener noreferrer" class="video-fb-link">Xem Reels gốc trên Facebook ↗</a>
                  <button type="button" class="video-close-inline" data-stop-video="${v.id}">Dừng</button>
                </div>
              </div>
            </div>
          `
            : `
            <div class="video-thumb" data-play-video="${v.id}" role="button" tabindex="0" aria-label="Phát video ${v.title}">
              <img src="${v.poster}" alt="${v.title}" loading="lazy" />
              <button type="button" class="video-play-btn" aria-label="Phát video">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="currentColor">
                  <polygon points="28,18 62,40 28,62"></polygon>
                </svg>
              </button>
            </div>
          `
        }
        <h2 class="video-title">${v.title}</h2>
      </article>
    `;
  }).join('');
}

function switchTab(tabName, updateHash = true) {
  const target = VALID_TABS.includes(tabName) ? tabName : 'home';

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    const isMatch = tab.dataset.tab === target;
    tab.classList.toggle('active', isMatch);
    tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });

  document.querySelectorAll('[data-tab-panel]').forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.tabPanel === target);
  });

  if (updateHash) {
    history.replaceState(null, '', target === 'home' ? '#home' : `#${target}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const collectionGrid = document.getElementById('collectionGrid');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistItems = document.getElementById('wishlistItems');
const dressModal = document.getElementById('dressModal');

function renderDresses() {
  const filtered =
    currentFilter === 'all'
      ? DRESSES
      : DRESSES.filter((item) => item.category === currentFilter);

  collectionGrid.innerHTML = filtered
    .map((dress) => {
      const isSaved = wishlist.includes(dress.id);
      return `
        <article class="dress-card">
          <div class="dress-thumb">
            <img src="${dress.image}" alt="${dress.name}" loading="lazy" />
            <span class="dress-tag">${dress.categoryLabel}</span>
            <button
              class="card-wish-btn ${isSaved ? 'active' : ''}"
              data-wish="${dress.id}"
              aria-label="Lưu ${dress.name} vào yêu thích"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
          <div class="dress-body">
            <h3>${dress.name}</h3>
            <div class="dress-silhouette">${dress.silhouette}</div>
            <p class="dress-desc">${dress.description}</p>
            <div class="dress-footer">
              <span class="dress-tier">${dress.tier}</span>
              <button class="btn btn-outline btn-sm" data-detail="${dress.id}">Xem chi tiết</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function updateWishlistUI() {
  localStorage.setItem('whiterose_wishlist', JSON.stringify(wishlist));
  wishlistCount.textContent = wishlist.length;

  const savedDresses = DRESSES.filter((d) => wishlist.includes(d.id));
  if (savedDresses.length === 0) {
    wishlistItems.innerHTML =
      '<p style="color:#66605a;text-align:center;margin-top:40px;">Bạn chưa lưu mẫu váy nào. Hãy bấm biểu tượng trái tim trên mẫu váy bạn yêu thích nhé!</p>';
  } else {
    wishlistItems.innerHTML = savedDresses
      .map(
        (d) => `
      <div class="wish-item">
        <img src="${d.image}" alt="${d.name}" />
        <div class="wish-item-info">
          <h4>${d.name}</h4>
          <span>${d.categoryLabel}</span>
        </div>
        <button class="remove-wish" data-remove="${d.id}" aria-label="Xóa khỏi yêu thích">&times;</button>
      </div>
    `
      )
      .join('');
  }
  renderDresses();
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((item) => item !== id);
  } else {
    wishlist.push(id);
  }
  updateWishlistUI();
}

function openDressModal(id) {
  const dress = DRESSES.find((d) => d.id === id);
  if (!dress) return;
  activeModalDressId = id;

  document.getElementById('modalImg').src = dress.image;
  document.getElementById('modalImg').alt = dress.name;
  document.getElementById('modalCategory').textContent = dress.categoryLabel;
  document.getElementById('modalTitle').textContent = dress.name;
  document.getElementById('modalDesc').textContent = dress.description;
  document.getElementById('modalSpecs').innerHTML = dress.specs
    .map((s) => `<li>${s}</li>`)
    .join('');

  const wishBtn = document.getElementById('modalWishBtn');
  wishBtn.textContent = wishlist.includes(id) ? 'Đã lưu yêu thích' : 'Lưu vào yêu thích';

  dressModal.classList.add('open');
  dressModal.setAttribute('aria-hidden', 'false');
}

function closeDressModal() {
  dressModal.classList.remove('open');
  dressModal.setAttribute('aria-hidden', 'true');
}

// Event Listeners
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderDresses();
  });
});

collectionGrid.addEventListener('click', (e) => {
  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    toggleWishlist(wishBtn.dataset.wish);
    return;
  }
  const detailBtn = e.target.closest('[data-detail]');
  if (detailBtn) {
    openDressModal(detailBtn.dataset.detail);
  }
});

document.getElementById('closeModalBtn').addEventListener('click', closeDressModal);
dressModal.addEventListener('click', (e) => {
  if (e.target === dressModal) closeDressModal();
});

document.getElementById('modalWishBtn').addEventListener('click', () => {
  if (!activeModalDressId) return;
  toggleWishlist(activeModalDressId);
  const wishBtn = document.getElementById('modalWishBtn');
  wishBtn.textContent = wishlist.includes(activeModalDressId)
    ? 'Đã lưu yêu thích'
    : 'Lưu vào yêu thích';
});

document.getElementById('modalBookBtn').addEventListener('click', () => {
  const dress = DRESSES.find((d) => d.id === activeModalDressId);
  closeDressModal();
  if (dress) {
    const notes = document.getElementById('notes');
    notes.value = `Tôi muốn đặt lịch thử mẫu: ${dress.name} (${dress.categoryLabel}).`;
  }
  switchTab('booking');
});

// Wishlist Drawer
document.getElementById('openWishlistBtn').addEventListener('click', () => {
  wishlistDrawer.classList.add('open');
  wishlistDrawer.setAttribute('aria-hidden', 'false');
});

document.getElementById('closeWishlistBtn').addEventListener('click', () => {
  wishlistDrawer.classList.remove('open');
  wishlistDrawer.setAttribute('aria-hidden', 'true');
});

wishlistDrawer.addEventListener('click', (e) => {
  if (e.target === wishlistDrawer) {
    wishlistDrawer.classList.remove('open');
    wishlistDrawer.setAttribute('aria-hidden', 'true');
  }
  const removeBtn = e.target.closest('[data-remove]');
  if (removeBtn) {
    toggleWishlist(removeBtn.dataset.remove);
  }
});

document.getElementById('bookWishlistBtn').addEventListener('click', () => {
  const savedNames = DRESSES.filter((d) => wishlist.includes(d.id)).map((d) => d.name);
  wishlistDrawer.classList.remove('open');
  if (savedNames.length > 0) {
    document.getElementById('notes').value = `Các mẫu váy muốn thử: ${savedNames.join(', ')}.`;
  }
  switchTab('booking');
});

// Tab Navigation & Mobile Nav
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
mobileMenuBtn.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

document.querySelectorAll('.nav-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    switchTab(tab.dataset.tab);
    mainNav.classList.remove('open');
  });
});

document.querySelectorAll('[data-tab-target]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(el.dataset.tabTarget);
    mainNav.classList.remove('open');
  });
});

window.addEventListener('hashchange', () => {
  const hashTab = window.location.hash.replace('#', '');
  switchTab(hashTab || 'home', false);
});

// Dán URL Web App từ Google Apps Script của trang Google Sheet vào đây để tự động lưu lịch hẹn
const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbyf1L2xfbg1av5MY9S9XGK66Oz2MAdFpME_2jpIw8ZkdS--ZRUe_A1ciNOVOzAlIf6z/exec';

// Booking Form
document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const feedback = document.getElementById('formFeedback');
  const submitBtn = form.querySelector('button[type="submit"]');

  const payload = {
    submittedAt: new Date().toLocaleString('vi-VN'),
    brideName: document.getElementById('brideName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    visitDate: document.getElementById('visitDate').value,
    serviceType: document.getElementById('serviceType').value,
    weddingDate: document.getElementById('weddingDate').value || 'Chưa xác định',
    notes: document.getElementById('notes').value.trim(),
    status: 'Chờ xác nhận',
  };

  submitBtn.disabled = true;
  submitBtn.textContent = 'Đang gửi...';

  try {
    if (GOOGLE_SHEETS_WEBAPP_URL) {
      await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
    } else if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.hostname.startsWith('192.168.')) {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Không thể ghi vào Google Sheets');
    } else {
      const localBookings = JSON.parse(localStorage.getItem('whiterose_bookings') || '[]');
      localBookings.push(payload);
      localStorage.setItem('whiterose_bookings', JSON.stringify(localBookings));
    }

    feedback.textContent = `Cảm ơn nàng dâu ${payload.brideName}! Yêu cầu đặt lịch Private 1:1 Fitting ngày ${payload.visitDate} đã được ghi nhận. White Rose Bridal sẽ liên hệ xác nhận qua SĐT/Zalo trong thời gian sớm nhất (Hotline: 0989 684 077).`;
    form.reset();
  } catch (err) {
    feedback.textContent = 'Có lỗi khi gửi yêu cầu, nàng vui lòng gọi trực tiếp Hotline 0989 684 077 nhé!';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Gửi yêu cầu đặt lịch';
  }
});

// Real Bride Lightbox
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

document.getElementById('bridePhotosGrid')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lightbox]');
  if (!btn) return;
  lightboxImg.src = btn.dataset.lightbox;
  lightboxCaption.textContent = btn.dataset.caption || '';
  photoLightbox.classList.add('open');
  photoLightbox.setAttribute('aria-hidden', 'false');
});

document.getElementById('closeLightboxBtn')?.addEventListener('click', () => {
  photoLightbox.classList.remove('open');
  photoLightbox.setAttribute('aria-hidden', 'true');
});

photoLightbox?.addEventListener('click', (e) => {
  if (e.target === photoLightbox) {
    photoLightbox.classList.remove('open');
    photoLightbox.setAttribute('aria-hidden', 'true');
  }
});

// Video Grid Events
document.getElementById('videoGrid')?.addEventListener('click', (e) => {
  const playTarget = e.target.closest('[data-play-video]');
  if (playTarget) {
    activeVideoId = playTarget.dataset.playVideo;
    renderVideos();
    return;
  }
  const stopTarget = e.target.closest('[data-stop-video]');
  if (stopTarget) {
    activeVideoId = null;
    renderVideos();
  }
});

// Render Home Calla-style Lookbook Slider
function renderHomeLookbook() {
  const track = document.getElementById('homeCollectionTrack');
  if (!track) return;
  track.innerHTML = DRESSES.map(
    (d) => `
    <div class="lookbook-slide" data-home-detail="${d.id}" role="button" tabindex="0">
      <img src="${d.image}" alt="${d.name}" loading="lazy" />
      <div class="lookbook-caption">
        ${d.name}
        <span>${d.categoryLabel}</span>
      </div>
    </div>
  `
  ).join('');
}

document.getElementById('homeCollectionTrack')?.addEventListener('click', (e) => {
  const slide = e.target.closest('[data-home-detail]');
  if (slide) openDressModal(slide.dataset.homeDetail);
});

document.getElementById('homeSliderPrev')?.addEventListener('click', () => {
  const track = document.getElementById('homeCollectionTrack');
  if (track) track.scrollBy({ left: -320, behavior: 'smooth' });
});

document.getElementById('homeSliderNext')?.addEventListener('click', () => {
  const track = document.getElementById('homeCollectionTrack');
  if (track) track.scrollBy({ left: 320, behavior: 'smooth' });
});

document.querySelectorAll('[data-service-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const select = document.getElementById('serviceType');
    if (select) select.value = btn.dataset.servicePreset;
    switchTab('booking');
  });
});

// Init
const initialHash = window.location.hash.replace('#', '');
switchTab(initialHash || 'home', false);
renderHomeLookbook();
renderVideos();
updateWishlistUI();
