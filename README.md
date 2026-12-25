# White Rose Bridal — Website & CMS

Website chính thức của **White Rose Bridal** (Tầng 3 - Tòa 398 Xã Đàn, Đống Đa, Hà Nội), xây dựng theo kiến trúc **đa trang chuẩn SEO**, **song ngữ Việt – Anh (VI / EN)** và tích hợp trang quản trị nội dung **Decap CMS** kết nối trực tiếp GitHub (không cần máy chủ backend hay cài đặt Node.js).

## 1. Cấu trúc thư mục

```text
white-rose-bridal/
├── index.html             # Trang chủ (Hero, Lookbook Slider, Services, Showroom)
├── collection.html        # Bộ sưu tập & bộ lọc kiểu dáng (?style=ballgown&dress=ballgown-1)
├── services.html          # Dịch vụ Private 1:1 Fitting, May đo & Ship quốc tế
├── brides.html            # Real Brides, Đánh giá & Thư viện ảnh
├── video.html             # Video Lookbook & Reels (hỗ trợ nhúng YouTube/Vimeo)
├── booking.html           # Form đặt lịch Private 1:1 Fitting & Liên hệ
├── data/
│   └── catalog.json       # Nguồn dữ liệu váy cưới, nhóm kiểu dáng & video (do CMS quản lý)
├── admin/
│   ├── index.html         # Giao diện đăng nhập Decap CMS (truy cập tại /admin/)
│   └── config.yml         # Cấu hình các trường nhập liệu & thư mục ảnh cho Decap CMS
├── apps-script/
│   └── Code.gs            # Mã Google Apps Script lưu lịch hẹn vào Sheets, lưu ảnh lên Drive & báo Email
├── images/                # Toàn bộ ảnh đã tối ưu định dạng WebP (+ cover-hero.jpg & logo.jpg cho OG/Favicon)
├── styles.css             # Giao diện toàn trang
├── script.js              # Logic tải catalog.json, song ngữ VI/EN, Wishlist, Modal, Booking & Tracking
├── robots.txt             # Khai báo chỉ mục cho Google Bot
└── sitemap.xml            # Sơ đồ 6 trang chuẩn SEO
```

## 2. Cách nhân viên tự thêm / sửa mẫu váy bằng Decap CMS (`/admin/`)

Toàn bộ danh sách váy cưới, nhóm kiểu dáng và video nằm trong `data/catalog.json` và được quản trị qua giao diện web tại `/admin/`:

### Kích hoạt đăng nhập trên Cloudflare Pages (chỉ cần làm 1 lần, miễn phí)
Repo đã tích hợp sẵn 2 Cloudflare Pages Functions (`functions/api/auth.js` và `functions/api/callback.js`) để nhân viên bấm **"Đăng nhập bằng GitHub"** ngay trên tên miền Cloudflare Pages của bạn:

1. **Tạo GitHub OAuth App:**
   - Vào **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**.
   - **Homepage URL:** `https://<tên-miền-cloudflare-của-bạn>` (ví dụ `https://white-rose-bridal.pages.dev` hoặc tên miền riêng).
   - **Authorization callback URL:** `https://<tên-miền-cloudflare-của-bạn>/api/callback`.
   - Bấm **Register application**, sau đó bấm **Generate a new client secret** để lấy `Client ID` và `Client Secret`.
2. **Dán 2 biến vào Cloudflare Pages:**
   - Mở **Cloudflare Dashboard → Workers & Pages** → chọn dự án `white-rose-bridal` → **Settings → Variables and Secrets**.
   - Thêm 2 biến (chọn **Secret** cho `GITHUB_CLIENT_SECRET`):
     - `GITHUB_CLIENT_ID`
     - `GITHUB_CLIENT_SECRET`
   - Bấm **Save** và **Retry deployment** (hoặc đẩy 1 commit mới lên GitHub).
3. **Cấp quyền cho nhân viên:**
   - Vào GitHub repo → **Settings → Collaborators → Add people** → thêm tài khoản GitHub của nhân viên.
   - Nhân viên mở `https://<tên-miền-cloudflare-của-bạn>/admin/` → bấm **Login with GitHub** → thêm/sửa váy, tải ảnh lên và bấm **Publish** (Cloudflare Pages sẽ tự động cập nhật web sau ~30 giây).

## 3. Cập nhật Google Apps Script cho Form Đặt Lịch

1. Mở Google Sheet đặt lịch → **Tiện ích mở rộng → Apps Script**.
2. Dán nội dung từ `apps-script/Code.gs` → **Lưu**.
3. Chọn **Triển khai → Quản lý bản triển khai → Chỉnh sửa → Phiên bản mới → Triển khai**.
4. Hệ thống tự động ghi đúng 9 cột hiện có (A → I) và lưu link ảnh mẫu khách gửi vào cột J (`Ảnh mẫu (Drive)`), đồng thời gửi Email thông báo tới `afatuyetnhung@gmail.com`.

## 4. Gắn mã đo lường (GA4 & Meta Pixel)

Mở `script.js` và điền ID thật của bạn vào đầu file:

```js
const ANALYTICS_CONFIG = {
  ga4MeasurementId: 'G-XXXXXXXXXX',
  metaPixelId: '123456789012345',
};
```

Web sẽ tự động ghi nhận lượt xem trang, lượt xem chi tiết váy (`view_item`), lượt bấm Zalo/Messenger/Hotline (`contact_click`), và lượt đặt lịch thành công (`generate_lead`).
