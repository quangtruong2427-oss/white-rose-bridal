// =========================================================================
// CẤU HÌNH ĐO LƯỜNG (GA4 & META PIXEL)
// Khi có ID thật, chỉ cần điền vào 2 dòng dưới đây là tự động kích hoạt.
// =========================================================================
const ANALYTICS_CONFIG = {
  ga4MeasurementId: '', // Ví dụ: 'G-XXXXXXXXXX'
  metaPixelId: '',      // Ví dụ: '123456789012345'
};

function initAnalytics() {
  if (ANALYTICS_CONFIG.ga4MeasurementId) {
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_CONFIG.ga4MeasurementId)}`;
    document.head.appendChild(gaScript);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ANALYTICS_CONFIG.ga4MeasurementId);
  }

  if (ANALYTICS_CONFIG.metaPixelId) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ANALYTICS_CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }
}

function trackEvent(eventName, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (typeof window.fbq === 'function') {
    const fbMap = {
      generate_lead: 'Lead',
      contact_click: 'Contact',
      view_item: 'ViewContent',
    };
    window.fbq('track', fbMap[eventName] || 'CustomEvent', params);
  }
}

const DRESSES = [
  {
    id: 'ballgown-1',
    group: 'ballgown',
    name: 'Ballgown Crystal Off-Shoulder',
    categoryLabel: 'Ballgown • Công chúa',
    silhouette: 'Tùng bồng đính đá lấp lánh trễ vai',
    image: 'images/styles/ballgown-1.webp',
    description: 'Váy cưới công chúa tùng bồng đính đá pha lê lấp lánh trễ vai, tôn lên bờ vai thanh mảnh và vòng eo thon gọn.',
    specs: ['Phom dáng: Dáng Công Chúa (Ballgown)', 'Chất liệu: Voan tulle cao cấp & pha lê đính tay', 'Dịch vụ: Thuê váy hoặc may đo theo số đo'],
  },
  {
    id: 'ballgown-2',
    group: 'ballgown',
    name: 'Ballgown 3D Floral Lace',
    categoryLabel: 'Ballgown • Công chúa',
    silhouette: 'Tùng bồng họa tiết hoa ren 3D',
    image: 'images/styles/ballgown-2.webp',
    description: 'Thiết kế tùng bồng cổ tích với họa tiết hoa ren nổi 3D tinh xảo, mang lại vẻ đẹp ngọt ngào và lãng mạn.',
    specs: ['Phom dáng: Dáng Công Chúa (Ballgown)', 'Chất liệu: Ren hoa 3D & lưới mềm nhập khẩu', 'Dịch vụ: Private 1:1 Fitting tại 398 Xã Đàn'],
  },
  {
    id: 'ballgown-3',
    group: 'ballgown',
    name: 'Signature Pastel Ballgown',
    categoryLabel: 'Signature Dress • Ballgown',
    silhouette: 'Tùng bồng lộng lẫy sân khấu tiệc cưới',
    image: 'images/styles/ballgown-3.webp',
    description: 'Thiết kế tùng bồng bắt sáng rực rỡ trên sân khấu tiệc cưới, được các cô dâu White Rose yêu thích.',
    specs: ['Phom dáng: Dáng Công Chúa (Ballgown)', 'Kỹ thuật: Đính kết thủ công tỉ mỉ nơi thân váy', 'Dịch vụ: Thuê váy cao cấp & may đo riêng'],
  },
  {
    id: 'aline-1',
    group: 'aline',
    name: 'A-Line Floral Camisole',
    categoryLabel: 'A-Line • Chữ A',
    silhouette: 'Dây mảnh cúp ngực xếp ly hoa nổi',
    image: 'images/styles/aline-1.webp',
    description: 'Váy cưới chữ A dây mảnh cúp ngực xếp ly hoa nổi nhẹ nhàng, thanh thoát và dễ di chuyển.',
    specs: ['Phom dáng: Dáng Chữ A (A-Line)', 'Phong cách: Nhẹ nhàng, bay bổng', 'Phù hợp: Tiệc ngoài trời & tiệc tối'],
  },
  {
    id: 'aline-2',
    group: 'aline',
    name: 'A-Line Lace Sweetheart',
    categoryLabel: 'A-Line • Chữ A',
    silhouette: 'Cúp ngực họa tiết hoa ren nhẹ nhàng',
    image: 'images/styles/aline-2.webp',
    description: 'Váy cưới dáng chữ A cúp ngực phủ ren hoa tinh tế, giúp tôn chiều cao và che khuyết điểm tự nhiên.',
    specs: ['Phom dáng: Dáng Chữ A (A-Line)', 'Chất liệu: Ren hoa mềm & voan tơ', 'Dịch vụ: Chỉnh sửa vừa vặn theo số đo'],
  },
  {
    id: 'aline-3',
    group: 'aline',
    name: 'A-Line Classic Satin',
    categoryLabel: 'A-Line • Chữ A',
    silhouette: 'Lụa satin cổ điển đính đá nhẹ nhàng',
    image: 'images/styles/aline-3.webp',
    description: 'Váy cưới lụa satin dáng chữ A cổ điển điểm xuyết đá pha lê nhẹ nhàng nơi eo, thanh lịch vượt thời gian.',
    specs: ['Phom dáng: Dáng Chữ A (A-Line)', 'Chất liệu: Lụa satin cao cấp có độ đứng phom', 'Dịch vụ: Cho thuê & may đo theo số đo'],
  },
  {
    id: 'mermaid-1',
    group: 'mermaid',
    name: 'White Rose Elegant Satin',
    categoryLabel: 'White Rose Elegant • Mermaid',
    silhouette: 'Lụa satin ôm dáng xếp ly cúp ngực',
    image: 'images/styles/mermaid-1.webp',
    description: 'Thiết kế thuộc dòng White Rose Elegant với chất liệu lụa satin ôm dáng xếp ly cúp ngực tôn đường cong quyến rũ.',
    specs: ['Phom dáng: Ôm Dáng / Đuôi Cá', 'Kỹ thuật: Xếp ly corset thủ công', 'Dịch vụ: Private 1:1 Fitting'],
  },
  {
    id: 'mermaid-2',
    group: 'mermaid',
    name: 'Sheath Satin Bow Split',
    categoryLabel: 'Mermaid & Sheath',
    silhouette: 'Lụa ôm dáng xẻ tà cúp ngực đính nơ',
    image: 'images/styles/mermaid-2.webp',
    description: 'Váy cưới lụa ôm dáng xẻ tà tinh tế kết hợp cúp ngực đính nơ hiện đại, vừa quyến rũ vừa thanh lịch.',
    specs: ['Phom dáng: Ôm Dáng / Xẻ tà', 'Chất liệu: Lụa mềm cao cấp', 'Phù hợp: Tiệc chính & chụp ảnh cưới'],
  },
  {
    id: 'strapless-1',
    group: 'strapless',
    name: 'Off-Shoulder Lace Dream',
    categoryLabel: 'Strapless & Off-Shoulder',
    silhouette: 'Trễ vai công chúa đính ren bồng bềnh',
    image: 'images/styles/strapless-1.webp',
    description: 'Thiết kế trễ vai công chúa đính ren bồng bềnh trong bộ ảnh Có hẹn với Thanh Xuân của White Rose Bridal.',
    specs: ['Phom dáng: Trễ vai bồng bềnh', 'Chất liệu: Ren Pháp & tulle mềm', 'Dịch vụ: Thuê váy & may đo'],
  },
  {
    id: 'strapless-2',
    group: 'strapless',
    name: 'Off-Shoulder Tiered Satin',
    categoryLabel: 'Strapless & Off-Shoulder',
    silhouette: 'Lụa satin trễ vai xếp tầng bồng bềnh',
    image: 'images/styles/strapless-2.webp',
    description: 'Váy cưới lụa satin trễ vai với phần chân váy xếp tầng bồng bềnh tạo chuyển động mềm mại theo từng bước đi.',
    specs: ['Phom dáng: Trễ vai xếp tầng', 'Chất liệu: Satin nhập khẩu cao cấp', 'Dịch vụ: Private 1:1 Fitting'],
  },
  {
    id: 'strapless-3',
    group: 'strapless',
    name: 'Sparkling Dream Couture',
    categoryLabel: 'Sparkling Dream • SS2027',
    silhouette: 'Cúp ngực đính kết pha lê lấp lánh',
    image: 'images/styles/strapless-3.webp',
    description: 'Thiết kế nổi bật trong bộ sưu tập Sparkling Dream với thân corset đính kết pha lê bắt sáng lộng lẫy.',
    specs: ['Phom dáng: Cúp ngực dáng bồng', 'Bộ sưu tập: Sparkling Dream SS2027', 'Dịch vụ: Thuê váy cao cấp & may đo'],
  },
  {
    id: 'highneck-1',
    group: 'highneck',
    name: 'White Rose Limited High-Neck',
    categoryLabel: 'White Rose Limited',
    silhouette: 'Cổ cao tay dài ren phối chân váy lụa',
    image: 'images/styles/highneck-1.webp',
    description: 'Thiết kế cổ cao tay dài phủ ren tinh xảo phối chân váy lụa thuộc dòng White Rose Limited quyền quý.',
    specs: ['Phom dáng: Cổ cao tay dài', 'Bộ sưu tập: White Rose Limited', 'Phù hợp: Lễ gia tiên & lễ đường trang trọng'],
  },
  {
    id: 'highneck-2',
    group: 'highneck',
    name: 'Illusion Sleeve A-Line',
    categoryLabel: 'High-Neck & Lace Sleeves',
    silhouette: 'Tay dài lưới xuyên thấu dáng chữ A',
    image: 'images/styles/highneck-2.webp',
    description: 'Váy cưới tay dài lưới xuyên thấu kết hợp dáng chữ A thanh lịch, kín đáo nhưng vẫn nhẹ nhàng bay bổng.',
    specs: ['Phom dáng: Tay dài chữ A', 'Chất liệu: Lưới tàng hình & ren thêu', 'Dịch vụ: Cho thuê & may đo'],
  },
  {
    id: 'highneck-3',
    group: 'highneck',
    name: 'Royal Lace Pleated Skirt',
    categoryLabel: 'High-Neck & Lace Sleeves',
    silhouette: 'Cổ cao tay dài ren phối tùng lụa xếp ly',
    image: 'images/styles/highneck-3.webp',
    description: 'Sự kết hợp sang trọng giữa phần thân ren cổ cao tay dài và tùng lụa xếp ly bồng bềnh cổ điển.',
    specs: ['Phom dáng: Cổ cao tay dài', 'Chất liệu: Ren cao cấp & lụa xếp ly', 'Dịch vụ: Private 1:1 Fitting'],
  },
  {
    id: 'minimalist-1',
    group: 'minimalist',
    name: 'Áo Dài Cưới Truyền Thống',
    categoryLabel: 'Minimalist & Áo Dài',
    silhouette: 'Áo dài cưới màu đỏ lễ gia tiên',
    image: 'images/styles/minimalist-1.webp',
    description: 'Thiết kế áo dài cưới truyền thống sắc đỏ rực rỡ, tôn nét duyên dáng cho lễ ăn hỏi và nghi thức gia tiên.',
    specs: ['Dòng thiết kế: Áo dài cưới White Rose', 'Chất liệu: Lụa cao cấp phom chuẩn', 'Dịch vụ: Cho thuê & may đo'],
  },
  {
    id: 'minimalist-2',
    group: 'minimalist',
    name: 'Minimalist Silk Slip Gown',
    categoryLabel: 'Minimalist & Áo Dài',
    silhouette: 'Lụa tối giản hai dây dáng chữ A',
    image: 'images/styles/minimalist-2.webp',
    description: 'Váy cưới lụa tối giản hai dây dáng chữ A thanh lịch, tôn khí chất hiện đại và vẻ đẹp tự nhiên của cô dâu.',
    specs: ['Phom dáng: Tối giản chữ A', 'Chất liệu: Lụa rủ mềm cao cấp', 'Dịch vụ: Thuê váy & may đo theo số đo'],
  },
];

const STYLE_GROUPS = [
  {
    id: 'ballgown',
    title: 'Dáng Công Chúa (Ballgown)',
    subtitle: 'Thiết kế thân corset ôm sát kết hợp tùng váy xòe bồng bềnh lộng lẫy, tôn vòng eo và che khuyết điểm hông đùi.',
  },
  {
    id: 'aline',
    title: 'Dáng Chữ A (A-Line)',
    subtitle: 'Phom dáng xòe nhẹ tự nhiên từ eo xuống chân, tôn chiều cao và mang lại sự thanh thoát, dễ di chuyển.',
  },
  {
    id: 'mermaid',
    title: 'Dáng Đuôi Cá / Ôm Dáng (Mermaid & Sheath)',
    subtitle: 'Ôm sát đường cong cơ thể quyến rũ với chất liệu lụa satin cao cấp và kỹ thuật xếp ly tinh xảo.',
  },
  {
    id: 'strapless',
    title: 'Cúp Ngực & Trễ Vai (Strapless & Off-Shoulder)',
    subtitle: 'Khoe trọn bờ vai thanh mảnh và xương quai xanh gợi cảm với phần corset dựng gọng chuẩn xác.',
  },
  {
    id: 'highneck',
    title: 'Cổ Cao & Tay Dài Ren (Royal High-Neck)',
    subtitle: 'Vẻ đẹp kín đáo, quyền quý với ren hoa nổi trên nền lưới tàng hình, phù hợp lễ gia tiên và tiệc sang trọng.',
  },
  {
    id: 'minimalist',
    title: 'Tối Giản & Áo Dài Cưới (Minimalist & Áo Dài)',
    subtitle: 'Nét đẹp tinh giản hiện đại cùng thiết kế áo dài cưới truyền thống chỉn chu cho lễ ăn hỏi và rước dâu.',
  },
];

let wishlist = JSON.parse(localStorage.getItem('whiterose_wishlist') || '[]');
let activeModalDressId = null;
const VALID_TABS = ['home', 'collection', 'services', 'brides', 'video', 'booking'];

const VIDEOS = [
  {
    id: 'vid-forever-feeling',
    title: 'NOT JUST A WEDDING DRESS BUT A FOREVER KIND OF FEELING | SS2027',
    poster: 'images/sparkling-dream.webp',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-sparkling-dream',
    title: 'SPARKLING DREAM | WHITE ROSE NEW COLLECTION',
    poster: 'images/sparkling-detail.webp',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-ngoc-anh',
    title: 'CÔ DÂU NGỌC ÁNH TRONG THIẾT KẾ MINIMALIST | WHITE ROSE BRIDAL',
    poster: 'images/collection-1.webp',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-philippines',
    title: 'NÀNG DÂU ĐẾN TỪ PHILIPPINES & 2 THIẾT KẾ RIÊNG TẠI WHITE ROSE',
    poster: 'images/limited-2.webp',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-limited-lace',
    title: 'WHITE ROSE LIMITED | VẺ ĐẸP CỔ ĐIỂN & QUYỀN QUÝ',
    poster: 'images/limited-1.webp',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
  {
    id: 'vid-viet-ha',
    title: 'SIGNATURE DRESS | CÔ DÂU VIỆT HÀ TRONG NGÀY TRỌNG ĐẠI',
    poster: 'images/vietha-1.webp',
    reelUrl: 'https://web.facebook.com/profile.php?id=100063606368907&sk=reels_tab',
  },
];

let currentStyleGroup = 'all';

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

const collectionGrid = document.getElementById('styleGroupsContainer');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistItems = document.getElementById('wishlistItems');
const dressModal = document.getElementById('dressModal');

function renderDresses() {
  const container = document.getElementById('styleGroupsContainer');
  if (!container) return;

  const groupsToShow =
    currentStyleGroup === 'all'
      ? STYLE_GROUPS
      : STYLE_GROUPS.filter((g) => g.id === currentStyleGroup);

  container.innerHTML = groupsToShow
    .map((g) => {
      const items = DRESSES.filter((d) => d.group === g.id);
      return `
      <div class="style-group-block" id="group-${g.id}">
        <div class="style-group-header">
          <div>
            <h3>${g.title}</h3>
            <p>${g.subtitle}</p>
          </div>
          <span class="style-group-count">${items.length} mẫu</span>
        </div>
        <div class="collection-grid">
          ${items
            .map((dress) => {
              const isSaved = wishlist.includes(dress.id);
              return `
              <article class="dress-card">
                <div class="dress-thumb">
                  <img src="${dress.image}" alt="${dress.name}" loading="lazy" data-detail="${dress.id}" style="cursor:pointer;" />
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
                    <button class="btn btn-outline-dark btn-sm" data-detail="${dress.id}">Xem chi tiết</button>
                    <button class="btn btn-dark btn-sm" data-style-book="${dress.name}">Đặt lịch thử</button>
                  </div>
                </div>
              </article>
            `;
            })
            .join('')}
        </div>
      </div>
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
  trackEvent('view_item', { item_id: dress.id, item_name: dress.name, item_category: dress.categoryLabel });
}

function closeDressModal() {
  dressModal.classList.remove('open');
  dressModal.setAttribute('aria-hidden', 'true');
}

// Event Listeners
document.getElementById('styleGroupsContainer')?.addEventListener('click', (e) => {
  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    toggleWishlist(wishBtn.dataset.wish);
    return;
  }
  const detailBtn = e.target.closest('[data-detail]');
  if (detailBtn) {
    openDressModal(detailBtn.dataset.detail);
    return;
  }
  const bookTarget = e.target.closest('[data-style-book]');
  if (bookTarget) {
    const notes = document.getElementById('notes');
    if (notes) notes.value = `Tôi muốn đặt lịch thử mẫu: ${bookTarget.dataset.styleBook}.`;
    switchTab('booking');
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
// Xem mã nguồn Apps Script nâng cấp (hỗ trợ lưu ảnh Drive + báo Email) tại: apps-script/Code.gs
const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbxdeK9Wr4eleVgc5ySBzDn7mFH3e_UJyzOjMuZRxGvXstkPk2QIKyHTnty7kuNZ_YP6/exec';
const MAX_UPLOAD_IMAGES = 3;
const SUBMIT_COOLDOWN_MS = 30000;

// Đặt ngày tối thiểu cho lịch thử váy là hôm nay
function getTodayISO() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

function initBookingConstraints() {
  const today = getTodayISO();
  const visitInput = document.getElementById('visitDate');
  const weddingInput = document.getElementById('weddingDate');
  if (visitInput) visitInput.min = today;
  if (weddingInput) weddingInput.min = today;
}

// Xem trước ảnh đã chọn ở form đặt lịch
const dressFileInput = document.getElementById('dressFile');
const dressFilePreview = document.getElementById('dressFilePreview');

dressFileInput?.addEventListener('change', () => {
  if (!dressFilePreview) return;
  const files = Array.from(dressFileInput.files || []);
  dressFilePreview.innerHTML = '';

  if (files.length > MAX_UPLOAD_IMAGES) {
    setFormFeedback(`Nàng chỉ nên chọn tối đa ${MAX_UPLOAD_IMAGES} ảnh mẫu váy để gửi nhanh nhất nhé!`, true);
  } else {
    setFormFeedback('', false);
  }

  files.slice(0, MAX_UPLOAD_IMAGES).forEach((file) => {
    const chip = document.createElement('div');
    chip.className = 'file-preview-chip';
    const thumb = document.createElement('img');
    thumb.alt = file.name;
    const objectUrl = URL.createObjectURL(file);
    thumb.src = objectUrl;
    thumb.onload = () => URL.revokeObjectURL(objectUrl);
    const label = document.createElement('span');
    label.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
    chip.appendChild(thumb);
    chip.appendChild(label);
    dressFilePreview.appendChild(chip);
  });
});

// Nén ảnh trên trình duyệt trước khi gửi lên Google Apps Script (tối đa 1000px, JPEG 0.78)
function compressImageToBase64(file, maxDim = 1000, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc file ảnh'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('File ảnh không hợp lệ'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const base64 = dataUrl.split(',')[1];
        const safeName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
        resolve({ name: safeName, mimeType: 'image/jpeg', base64 });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function setFormFeedback(message, isError = false) {
  const feedback = document.getElementById('formFeedback');
  if (!feedback) return;
  feedback.textContent = message;
  feedback.classList.toggle('is-error', isError && Boolean(message));
  feedback.classList.toggle('is-success', !isError && Boolean(message));
}

function isValidPhone(rawPhone) {
  const cleaned = rawPhone.replace(/[\s().-]/g, '');
  return /^\+?\d{9,15}$/.test(cleaned);
}

// Booking Form (Calla-style rich fields synced to Google Sheets + Drive Image Upload)
function getCheckedValues(name) {
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
}

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');

  // 1. Chống spam bot bằng honeypot
  const honeypot = document.getElementById('websiteHp')?.value.trim();
  if (honeypot) {
    setFormFeedback('Yêu cầu đặt lịch đã được ghi nhận.', false);
    form.reset();
    return;
  }

  // 2. Chống bấm gửi liên tục (cooldown 30s)
  const lastSubmitAt = Number(localStorage.getItem('whiterose_last_booking_ts') || '0');
  if (Date.now() - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
    setFormFeedback('Yêu cầu trước của bạn vừa được gửi. Vui lòng đợi khoảng 30 giây nếu muốn gửi thêm lịch mới nhé!', true);
    return;
  }

  // 3. Kiểm tra dữ liệu đầu vào
  const rawName = document.getElementById('brideName').value.trim();
  const rawPhone = document.getElementById('phone').value.trim();
  const fbName = document.getElementById('facebookName')?.value.trim();
  const visitDateVal = document.getElementById('visitDate').value;
  const weddingDateVal = document.getElementById('weddingDate').value;
  const todayISO = getTodayISO();

  if (rawName.length < 2) {
    setFormFeedback('Vui lòng nhập đầy đủ Họ & Tên của bạn.', true);
    document.getElementById('brideName').focus();
    return;
  }
  if (!isValidPhone(rawPhone)) {
    setFormFeedback('Số điện thoại chưa đúng định dạng (cần 9–15 chữ số, ví dụ 094 151 86 88).', true);
    document.getElementById('phone').focus();
    return;
  }
  if (!visitDateVal) {
    setFormFeedback('Vui lòng chọn ngày bạn muốn đến thử váy.', true);
    document.getElementById('visitDate').focus();
    return;
  }
  if (visitDateVal < todayISO) {
    setFormFeedback('Ngày thử váy không thể ở trong quá khứ. Vui lòng chọn từ hôm nay trở đi nhé!', true);
    document.getElementById('visitDate').focus();
    return;
  }

  const rawFiles = Array.from(document.getElementById('dressFile')?.files || []);
  if (rawFiles.length > MAX_UPLOAD_IMAGES) {
    setFormFeedback(`Vui lòng chọn tối đa ${MAX_UPLOAD_IMAGES} ảnh mẫu váy thôi nhé!`, true);
    return;
  }

  const visitTimes = getCheckedValues('visitTimes');
  const serviceNeeds = getCheckedValues('serviceNeeds');
  const dressLines = getCheckedValues('dressLines');
  const silhouettes = getCheckedValues('silhouettes');
  const styleMoods = getCheckedValues('styleMoods');
  const extraNote = document.getElementById('notes').value.trim();

  submitBtn.disabled = true;
  submitBtn.textContent = rawFiles.length ? 'Đang nén ảnh & gửi...' : 'Đang gửi...';
  setFormFeedback('', false);

  try {
    const uploadedImages = [];
    for (const file of rawFiles) {
      if (!file.type.startsWith('image/')) continue;
      const compressed = await compressImageToBase64(file);
      uploadedImages.push(compressed);
    }

    const noteParts = [];
    if (dressLines.length) noteParts.push(`Dòng váy: ${dressLines.join(', ')}`);
    if (silhouettes.length) noteParts.push(`Phom dáng: ${silhouettes.join(', ')}`);
    if (styleMoods.length) noteParts.push(`Phong cách: ${styleMoods.join(', ')}`);
    if (uploadedImages.length) noteParts.push(`Ảnh mẫu đính kèm: ${uploadedImages.map((f) => f.name).join(', ')}`);
    if (extraNote) noteParts.push(`Ghi chú: ${extraNote}`);

    const payload = {
      submittedAt: new Date().toLocaleString('vi-VN'),
      brideName: rawName,
      facebookLink: fbName || '',
      phone: rawPhone,
      visitDate: visitTimes.length ? `${visitDateVal} (${visitTimes.join(', ')})` : visitDateVal,
      serviceType: serviceNeeds.length ? serviceNeeds.join(', ') : 'Private 1:1 Fitting',
      weddingDate: weddingDateVal || 'Chưa xác định',
      notes: noteParts.join(' | '),
      status: 'Chờ xác nhận',
      uploadedImages,
      websiteHp: '',
    };

    if (GOOGLE_SHEETS_WEBAPP_URL) {
      try {
        const res = await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch (corsOrNetErr) {
        // Fallback cho Apps Script chưa trả header CORS nhưng vẫn có kết nối mạng
        if (!navigator.onLine) throw corsOrNetErr;
        await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      }
    } else if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.hostname.startsWith('192.168.')) {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Không thể ghi vào Google Sheets');
    } else {
      const localBookings = JSON.parse(localStorage.getItem('whiterose_bookings') || '[]');
      localBookings.push({ ...payload, uploadedImages: uploadedImages.map((i) => i.name) });
      localStorage.setItem('whiterose_bookings', JSON.stringify(localBookings));
    }

    localStorage.setItem('whiterose_last_booking_ts', String(Date.now()));
    trackEvent('generate_lead', {
      service_type: payload.serviceType,
      has_images: uploadedImages.length > 0,
    });

    setFormFeedback(
      `Cảm ơn nàng dâu ${payload.brideName}! Yêu cầu đặt lịch Private 1:1 Fitting ngày ${payload.visitDate} đã được ghi nhận. White Rose Bridal sẽ liên hệ xác nhận qua SĐT/Zalo trong thời gian sớm nhất (Hotline: 094 151 86 88).`,
      false
    );
    form.reset();
    if (dressFilePreview) dressFilePreview.innerHTML = '';
  } catch (err) {
    setFormFeedback(
      'Không thể gửi yêu cầu lúc này (vui lòng kiểm tra kết nối mạng) hoặc gọi/nhắn Zalo trực tiếp Hotline 094 151 86 88 để được hỗ trợ ngay nhé!',
      true
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Gửi yêu cầu đặt lịch';
  }
});

// Real Bride & Style Lightbox with Prev/Next navigation
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
let lightboxGallery = [];
let lightboxIndex = 0;

function openLightboxAt(items, index) {
  if (!items.length) return;
  lightboxGallery = items;
  lightboxIndex = (index + items.length) % items.length;
  const current = lightboxGallery[lightboxIndex];
  lightboxImg.src = current.src;
  lightboxCaption.textContent = current.caption || '';
  const showArrows = lightboxGallery.length > 1;
  document.getElementById('lightboxPrevBtn').style.display = showArrows ? 'flex' : 'none';
  document.getElementById('lightboxNextBtn').style.display = showArrows ? 'flex' : 'none';
  photoLightbox.classList.add('open');
  photoLightbox.setAttribute('aria-hidden', 'false');
}

document.getElementById('bridePhotosGrid')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lightbox]');
  if (!btn) return;
  const allBtns = Array.from(document.querySelectorAll('#bridePhotosGrid [data-lightbox]'));
  const items = allBtns.map((b) => ({ src: b.dataset.lightbox, caption: b.dataset.caption || '' }));
  openLightboxAt(items, allBtns.indexOf(btn));
});

document.getElementById('lightboxPrevBtn')?.addEventListener('click', () => {
  openLightboxAt(lightboxGallery, lightboxIndex - 1);
});

document.getElementById('lightboxNextBtn')?.addEventListener('click', () => {
  openLightboxAt(lightboxGallery, lightboxIndex + 1);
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

// Drag-to-scroll for Home Lookbook Slider
const homeTrack = document.getElementById('homeCollectionTrack');
let isDraggingSlider = false;
let dragStartX = 0;
let dragStartScroll = 0;
let dragMoved = false;

homeTrack?.addEventListener('mousedown', (e) => {
  isDraggingSlider = true;
  dragMoved = false;
  dragStartX = e.pageX;
  dragStartScroll = homeTrack.scrollLeft;
  homeTrack.classList.add('dragging');
});

window.addEventListener('mousemove', (e) => {
  if (!isDraggingSlider || !homeTrack) return;
  const dx = e.pageX - dragStartX;
  if (Math.abs(dx) > 5) dragMoved = true;
  homeTrack.scrollLeft = dragStartScroll - dx;
});

window.addEventListener('mouseup', () => {
  if (!isDraggingSlider || !homeTrack) return;
  isDraggingSlider = false;
  homeTrack.classList.remove('dragging');
});

document.getElementById('homeCollectionTrack')?.addEventListener('click', (e) => {
  if (dragMoved) {
    dragMoved = false;
    return;
  }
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
    const targetVal = btn.dataset.servicePreset;
    document.querySelectorAll('input[name="serviceNeeds"]').forEach((cb) => {
      cb.checked = targetVal.includes('May đo') ? cb.value.includes('May đo') : cb.value === targetVal;
    });
    switchTab('booking');
  });
});

function selectStyleGroup(groupId) {
  currentStyleGroup = groupId || 'all';
  document.querySelectorAll('.dropdown-item[data-style-link]').forEach((item) => {
    item.classList.toggle('active', item.dataset.styleLink === currentStyleGroup);
  });
  renderDresses();
}

const collectionDropdown = document.getElementById('collectionDropdown');
collectionDropdown?.querySelector('.has-dropdown')?.addEventListener('click', (e) => {
  if (window.innerWidth <= 1060) {
    e.stopPropagation();
    const isOpen = collectionDropdown.classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  } else {
    selectStyleGroup('all');
  }
});

document.querySelectorAll('.dropdown-item[data-style-link]').forEach((item) => {
  item.addEventListener('click', () => {
    selectStyleGroup(item.dataset.styleLink);
    switchTab('collection');
    collectionDropdown?.classList.remove('open');
    mainNav.classList.remove('open');
  });
});

// Track clicks on quick contact buttons (Zalo, Messenger, Phone)
document.querySelectorAll('[data-track-contact]').forEach((el) => {
  el.addEventListener('click', () => {
    trackEvent('contact_click', { channel: el.dataset.trackContact });
  });
});

// Init
initAnalytics();
initBookingConstraints();
const initialHash = window.location.hash.replace('#', '');
switchTab(initialHash || 'home', false);
renderHomeLookbook();
renderVideos();
updateWishlistUI();
