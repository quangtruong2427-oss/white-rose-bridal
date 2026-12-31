// =========================================================================
// CẤU HÌNH ĐO LƯỜNG (GA4 & META PIXEL)
// Khi có ID thật, chỉ cần điền vào 2 dòng dưới đây là tự động kích hoạt.
// =========================================================================
const ANALYTICS_CONFIG = {
  ga4MeasurementId: '', // Ví dụ: 'G-XXXXXXXXXX'
  metaPixelId: '',      // Ví dụ: '123456789012345'
};

// URL Web App từ Google Apps Script (xem mã nguồn chuẩn tại apps-script/Code.gs)
const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbxdeK9Wr4eleVgc5ySBzDn7mFH3e_UJyzOjMuZRxGvXstkPk2QIKyHTnty7kuNZ_YP6/exec';
const MAX_UPLOAD_IMAGES = 3;
const SUBMIT_COOLDOWN_MS = 30000;

// =========================================================================
// TỪ ĐIỂN SONG NGỮ VIỆT – ANH (VI / EN)
// =========================================================================
const TRANSLATIONS = {
  vi: {
    'nav.home': 'Trang Chủ',
    'nav.collection': 'Bộ Sưu Tập',
    'nav.services': 'Dịch Vụ',
    'nav.brides': 'Cô Dâu Thực Tế',
    'nav.video': 'Video',
    'nav.contact': 'Liên Hệ',
    'nav.bookNow': 'Đặt Lịch',
    'dropdown.all': 'TẤT CẢ',
    'dropdown.ballgown': 'DÁNG CÔNG CHÚA',
    'dropdown.aline': 'DÁNG CHỮ A',
    'dropdown.mermaid': 'DÁNG ĐUÔI CÁ',
    'dropdown.strapless': 'CÚP NGỰC & TRỄ VAI',
    'dropdown.highneck': 'CỔ CAO & TAY DÀI',
    'dropdown.minimalist': 'TỐI GIẢN & ÁO DÀI',
    'common.clickHere': 'Bấm vào đây',
    'common.address': 'Tầng 3 - Tòa 398 Xã Đàn, Đống Đa, Hà Nội',
    'common.hoursLabel': 'Giờ mở cửa:',
    'common.hoursVal': '09:00 – 21:00 hàng ngày (theo lịch hẹn)',
    'home.introTitle': 'NƠI NHỮNG GIẤC MƠ NGÀY CƯỚI ĐƯỢC NÂNG NIU',
    'home.introDesc': 'Chúng tôi mang đến những thiết kế váy cưới, áo dài cưới và phụ kiện được tuyển chọn kỹ lưỡng từ chất liệu cao cấp nhập khẩu và kỹ thuật đính kết thủ công tỉ mỉ, giúp mỗi cô dâu tỏa sáng theo cách riêng của mình.',
    'home.collectionSub': 'Tuyển tập các thiết kế White Rose Limited, White Rose Elegant, Sparkling Dream & Signature Dress',
    'home.splitDesc': 'Khám phá phom dáng công chúa bồng bềnh, cổ cao ren Pháp và đường cắt tối giản hiện đại.',
    'home.viewAll': 'XEM TẤT CẢ',
    'home.serviceSub': 'Trải nghiệm dịch vụ cưới chuẩn mực tại Tầng 3 – 398 Xã Đàn hoặc đặt may đo từ xa trên toàn thế giới.',
    'home.banner1Title': 'CHO THUÊ VÁY CÓ SẴN',
    'home.banner1Desc': 'Tuyển chọn từ các bộ sưu tập White Rose Limited, Elegant & Sparkling Dream mới nhất',
    'home.banner2Title': 'MAY ĐO',
    'home.banner2Desc': 'Thiết kế và chỉnh sửa chuẩn theo số đo cá nhân của từng cô dâu — Hỗ trợ ship toàn thế giới',
    'home.banner3Desc': 'Không gian thử váy riêng tư tuyệt đối theo lịch hẹn cùng stylist của White Rose Bridal',
    'home.val1': 'May đo tinh xảo từ chất liệu nhập khẩu & đính kết thủ công',
    'home.val2': 'Tư vấn & vận chuyển quốc tế qua Zalo / WhatsApp 094 151 86 88',
    'home.val3': 'Thử váy 1:1 theo lịch hẹn • 94% cô dâu đề xuất trên Facebook',
    'home.showroomHotline': 'Hotline thử váy:',
    'home.showroomBespoke': 'May đo / Zalo / WhatsApp:',
    'home.bookFitting': 'ĐẶT LỊCH THỬ VÁY',
    'home.viewMap': 'XEM ĐỊA CHỈ',
    'collection.tag': 'BỘ SƯU TẬP & KIỂU DÁNG WHITE ROSE',
    'collection.desc': 'Tổng hợp các thiết kế váy cưới từ White Rose Bridal được sắp xếp theo từng nhóm kiểu dáng — bấm vào từng mẫu để xem chi tiết hoặc lưu vào danh sách thử váy.',
    'collection.countSuffix': 'mẫu',
    'collection.viewDetail': 'Xem chi tiết',
    'collection.bookDress': 'Đặt lịch thử',
    'services.tag': 'DỊCH VỤ & TRẢI NGHIỆM',
    'services.desc': 'Không gian thử váy riêng tư tuyệt đối, đồng hành cùng stylist chuyên nghiệp tại Hà Nội hoặc đặt may từ xa.',
    'services.c1Title': 'Cho Thuê Váy Cao Cấp',
    'services.c1Desc': 'Tuyển chọn từ các bộ sưu tập Limited, Elegant và Sparkling Dream SS2027 với phom dáng chuẩn chỉnh, được bảo quản và làm mới trước mỗi lễ cưới.',
    'services.c2Desc': 'Mỗi khung giờ chỉ phục vụ một cô dâu theo lịch hẹn trước (094 151 86 88), đảm bảo sự riêng tư, thoải mái và tư vấn phom dáng phù hợp nhất.',
    'services.c3Title': 'May Đo & Ship Toàn Cầu',
    'services.c3Desc': 'Thiết kế riêng theo số đo cá nhân và vận chuyển quốc tế. Các cô dâu ở nước ngoài chỉ cần gửi ngày cưới và mẫu yêu thích qua Zalo/WhatsApp 094 151 86 88.',
    'services.c4Title': 'Áo Dài Cưới & Phụ Kiện',
    'services.c4Desc': 'Hoàn thiện diện mạo ngày trọng đại với áo dài cưới truyền thống tinh xảo, khăn voan (veil), vương miện và phụ kiện đồng bộ.',
    'brides.tag': 'CÔ DÂU WHITE ROSE',
    'brides.desc': '94% cô dâu đề xuất White Rose Bridal sau trải nghiệm thử váy và đồng hành trong ngày trọng đại.',
    'brides.q1': '“Các bạn nghe tui, thử váy ở đây không làm mọi người thất vọng đâu.”',
    'brides.q1Sub': 'Đánh giá trên Facebook Page (94% Đề xuất)',
    'brides.q2': '“Trong thiết kế Signature Dress sắc hồng pastel dịu nhẹ, phom dáng bồng A công chúa và thân váy đính kết thủ công giúp mình tự tin trong từng bước đi.”',
    'brides.q2Author': 'Cô dâu Việt Hà',
    'brides.q2Sub': 'Thiết kế Signature Dress • Tháng 12',
    'brides.q3': '“Nàng dâu đến từ Philippines cùng chú rể đã có buổi thử váy ưng ý tại White Rose với 2 mẫu váy cao cấp thiết kế riêng theo số đo.”',
    'brides.q3Author': 'Khách hàng Quốc tế',
    'brides.galleryTag': 'KHOẢNH KHẮC NGÀY TRỌNG ĐẠI',
    'brides.galleryTitle': 'Khoảnh khắc hạnh phúc của các nàng dâu White Rose',
    'brides.seeMoreFb': 'Xem thêm trên Facebook ↗',
    'booking.tag': 'ĐẶT LỊCH HẸN THỬ VÁY',
    'booking.title': 'Bắt đầu hành trình tìm kiếm chiếc váy trong mơ',
    'booking.desc': 'Để được phục vụ chu đáo nhất trong không gian Private 1:1 Fitting, nàng vui lòng đặt lịch hẹn trước qua biểu mẫu hoặc liên hệ trực tiếp các hotline của White Rose Bridal.',
    'booking.showroomLabel': 'Showroom Hà Nội',
    'booking.hotlineLabel': 'Hotline Đặt Lịch Thử Váy',
    'booking.bespokeLabel': 'May Đo & Quốc Tế (Zalo / WhatsApp)',
    'booking.fbLabel': 'Facebook Chính Thức',
    'booking.formTitle': 'Thông tin đặt lịch Private Fitting',
    'booking.nameLabel': 'Họ&Tên: *',
    'booking.namePh': 'Họ&Tên',
    'booking.phoneLabel': 'Số điện thoại (Zalo / WhatsApp): *',
    'booking.phonePh': 'Ví dụ: 094 151 86 88',
    'booking.fbInputLabel': 'Link Facebook của bạn',
    'booking.fbInputPh': 'Link Facebook của bạn',
    'booking.weddingDateLabel': 'Ngày cưới:',
    'booking.linesLabel': 'Các dòng váy muốn thử:',
    'booking.lineMinimalist': 'Minimalist & Áo dài cưới',
    'booking.serviceNeedsLabel': 'Nhu cầu về dịch vụ bạn muốn sử dụng',
    'booking.srvCustom': 'Thiết kế riêng',
    'booking.srvBespoke': 'May đo theo mẫu có sẵn',
    'booking.srvRental': 'Thuê váy có sẵn',
    'booking.silhouetteLabel': 'Bạn thích phom dáng váy nào?',
    'booking.silMermaid': 'Đuôi cá',
    'booking.silSheath': 'Xuông mềm',
    'booking.silAline': 'Dáng chữ A',
    'booking.silBallgown': 'Xoè to',
    'booking.moodLabel': 'Bạn thích phong cách váy nào',
    'booking.moodSimple': 'Trơn đơn giản',
    'booking.moodLace': 'Ren tinh tế',
    'booking.moodSparkle': 'Lấp lánh lộng lẫy',
    'booking.visitDateLabel': 'Lựa chọn ngày bạn muốn thử váy *',
    'booking.visitTimeLabel': 'Thời gian bạn muốn thử váy',
    'booking.timeMorning': 'Sáng',
    'booking.timeNoon': 'Trưa',
    'booking.timeAfternoon': 'Chiều',
    'booking.timeEvening': 'Tối',
    'booking.fileLabel': 'Bạn có thể gửi White Rose những mẫu váy mà bạn thích, White Rose sẽ chuẩn bị trước những mẫu váy đó hoặc tương tự vào ngày bạn đến thử để buổi thử váy được hiệu quả nhất',
    'booking.fileHint': 'Hỗ trợ tối đa 3 ảnh (tự động nén nhẹ khi gửi lên hệ thống).',
    'booking.notesPh': 'Ghi chú thêm hoặc tên mẫu váy bạn đã chọn...',
    'booking.submit': 'Gửi yêu cầu đặt lịch',
    'footer.tagline': 'Nơi những giấc mơ ngày cưới được nâng niu bằng sự tinh tế và đẳng cấp.',
    'footer.showroomLabel': 'Showroom:',
    'footer.privacy': 'Chính sách bảo mật',
    'footer.terms': 'Điều khoản thuê & may đo',
    'footer.copyright': '© 2026 White Rose Bridal. Thiết kế cho ngày trọng đại.',
    'faq.tag': 'GIẢI ĐÁP NHANH',
    'faq.title': 'CÂU HỎI THƯỜNG GẶP',
    'faq.sub': 'Những thông tin cô dâu thường quan tâm trước khi đến thử váy hoặc đặt may đo tại White Rose Bridal.',
    'faq.q1': 'Thử váy Private 1:1 tại White Rose Bridal có mất phí không?',
    'faq.a1': 'Không, buổi tư vấn và thử váy Private 1:1 theo lịch hẹn tại showroom Tầng 3 – 398 Xã Đàn hoàn toàn miễn phí. Nàng chỉ cần đặt lịch trước để showroom dành riêng khung giờ và chuẩn bị sẵn các mẫu váy nàng thích.',
    'faq.q2': 'Nên đặt lịch thử váy hoặc đặt may đo trước ngày cưới bao lâu?',
    'faq.a2': 'Với thuê váy có sẵn, nàng nên đến thử trước ngày cưới từ 1–3 tháng để giữ lịch mẫu váy đẹp nhất. Với váy may đo riêng (Bespoke), thời gian hoàn thiện thủ công từ 4–8 tuần tùy mức độ đính kết.',
    'faq.q3': 'Thuê váy có được chỉnh sửa theo số đo cơ thể không?',
    'faq.a3': 'Có. Trước ngày cưới 3–5 ngày, nàng sẽ có buổi fitting cuối để thợ may của White Rose chỉnh sửa ôm vừa vặn theo số đo thực tế và hấp mới hoàn chỉnh trước khi nhận váy.',
    'faq.q4': 'Cô dâu ở nước ngoài đặt may đo & ship toàn cầu như thế nào?',
    'faq.a4': 'Nàng chỉ cần nhắn ngày cưới và các mẫu yêu thích qua Zalo/WhatsApp +84 94 151 86 88. Stylist sẽ hướng dẫn lấy số đo qua video call, gửi ảnh và video kiểm tra váy hoàn thiện trước khi đóng hộp gửi chuyển phát nhanh quốc tế (DHL/FedEx).',
    'faq.q5': 'Showroom mở cửa vào khung giờ nào?',
    'faq.a5': 'Showroom White Rose Bridal mở cửa từ 09:00 – 21:00 tất cả các ngày trong tuần (kể cả Thứ 7, Chủ Nhật) theo lịch hẹn Private 1:1 để đảm bảo sự riêng tư tốt nhất cho mỗi cô dâu.',
    'privacy.tag': 'PHÁP LÝ & QUYỀN RIÊNG TƯ',
    'privacy.title': 'CHÍNH SÁCH BẢO MẬT',
    'privacy.updated': 'Cập nhật lần cuối: 2026 • White Rose Bridal Hà Nội',
    'privacy.s1Title': '1. Thông tin chúng tôi thu thập',
    'privacy.s1Body': 'Khi nàng đặt lịch hẹn Private 1:1 Fitting hoặc liên hệ tư vấn trên website, White Rose Bridal chỉ thu thập các thông tin cần thiết do nàng chủ động cung cấp: Họ và tên, số điện thoại (Zalo/WhatsApp), đường dẫn Facebook/Instagram (không bắt buộc), ngày cưới dự kiến, ngày giờ thử váy, phong cách yêu thích và ảnh mẫu váy đính kèm.',
    'privacy.s2Title': '2. Mục đích sử dụng thông tin',
    'privacy.s2Body': 'Thông tin của nàng chỉ được sử dụng cho mục đích xác nhận lịch hẹn thử váy, chuẩn bị trước các mẫu váy phù hợp tại showroom 398 Xã Đàn, tư vấn may đo/giao nhận trong nước và quốc tế, và chăm sóc khách hàng trước – sau ngày cưới.',
    'privacy.s3Title': '3. Cam kết bảo mật & chia sẻ dữ liệu',
    'privacy.s3Body': 'White Rose Bridal cam kết không bán, cho thuê hoặc chia sẻ thông tin cá nhân của khách hàng cho bất kỳ bên thứ ba nào phục vụ mục đích thương mại. Dữ liệu đặt lịch và ảnh mẫu váy được lưu trữ bảo mật nội bộ và chỉ nhân sự tư vấn của showroom mới có quyền truy cập.',
    'privacy.s4Title': '4. Cookie & công cụ đo lường',
    'privacy.s4Body': 'Website sử dụng bộ nhớ trình duyệt (localStorage) để lưu danh sách váy yêu thích (Wishlist) và ngôn ngữ hiển thị (VI/EN) của nàng. Trong trường hợp bật công cụ phân tích (Google Analytics / Meta Pixel), dữ liệu chỉ dùng ở dạng tổng hợp ẩn danh nhằm cải thiện trải nghiệm trang web.',
    'privacy.s5Title': '5. Quyền chỉnh sửa hoặc xóa thông tin',
    'privacy.s5Body': 'Bất cứ lúc nào, nàng có quyền yêu cầu xem, cập nhật hoặc xóa bỏ thông tin đặt lịch và ảnh mẫu đã gửi bằng cách liên hệ trực tiếp Hotline/Zalo 094 151 86 88 hoặc email afatuyetnhung@gmail.com.',
    'terms.tag': 'CHÍNH SÁCH DỊCH VỤ',
    'terms.title': 'ĐIỀU KHOẢN THUÊ & MAY ĐO',
    'terms.updated': 'Áp dụng cho dịch vụ thử váy tại Hà Nội & đặt may đo toàn cầu',
    'terms.s1Title': '1. Đặt lịch Private 1:1 Fitting',
    'terms.s1Body': 'Để đảm bảo mỗi khung giờ chỉ phục vụ riêng một cô dâu cùng stylist, nàng vui lòng đặt lịch trước qua website hoặc Zalo/Hotline 094 151 86 88. Nếu cần đổi giờ hẹn, nàng hãy nhắn trước ít nhất 4 tiếng để showroom sắp xếp lại lịch trống.',
    'terms.s2Title': '2. Chính sách cho thuê váy cưới & chỉnh sửa số đo',
    'terms.s2Body': 'Mỗi mẫu váy thuê được giữ lịch độc quyền cho ngày cưới của nàng ngay khi hoàn tất đặt cọc giữ váy. Trước lễ cưới 3–5 ngày, showroom tiến hành chỉnh sửa vừa vặn theo số đo thực tế và hấp mới hoàn chỉnh. Váy cần được hoàn trả đúng hạn theo thỏa thuận trên phiếu thuê.',
    'terms.s3Title': '3. Chính sách đặt may đo riêng (Bespoke)',
    'terms.s3Body': 'Thời gian hoàn thiện một thiết kế may đo thủ công từ 4 đến 8 tuần tùy mức độ đính kết. Quá trình may đo gồm tư vấn phom dáng & chất liệu, lấy số đo (trực tiếp tại Hà Nội hoặc hướng dẫn đo online cho khách ở xa), thử phom (fitting) và hoàn thiện chi tiết đính kết cuối cùng.',
    'terms.s4Title': '4. Vận chuyển toàn cầu (Worldwide Shipping)',
    'terms.s4Body': 'White Rose Bridal hỗ trợ đóng gói hộp bảo vệ cao cấp và gửi chuyển phát nhanh quốc tế (DHL/FedEx) tới Mỹ, Úc, Châu Âu, Nhật Bản, Philippines và nhiều quốc gia khác. Cô dâu ở nước ngoài được gửi ảnh & video kiểm tra chi tiết váy hoàn thiện trước khi xuất gửi.',
    'float.zalo': 'Chat Zalo',
    'modal.bookThis': 'Đặt lịch thử mẫu này',
    'modal.saveWish': 'Lưu vào yêu thích',
    'modal.savedWish': 'Đã lưu yêu thích',
    'wishlist.title': 'Váy cưới yêu thích',
    'wishlist.bookSaved': 'Đặt lịch thử các mẫu đã chọn',
    'wishlist.empty': 'Bạn chưa lưu mẫu váy nào. Hãy bấm biểu tượng trái tim trên mẫu váy bạn yêu thích nhé!',
    'video.playing': 'Đang phát Lookbook Preview',
    'video.watchFb': 'Xem Reels gốc trên Facebook ↗',
    'video.stop': 'Dừng',
  },
  en: {
    'nav.home': 'Home',
    'nav.collection': 'All Collection',
    'nav.services': 'Services',
    'nav.brides': 'Real Brides',
    'nav.video': 'Video',
    'nav.contact': 'Contact',
    'nav.bookNow': 'Book Now',
    'dropdown.all': 'ALL COLLECTION',
    'dropdown.ballgown': 'BALLGOWN',
    'dropdown.aline': 'A-LINE',
    'dropdown.mermaid': 'MERMAID & SHEATH',
    'dropdown.strapless': 'STRAPLESS & OFF-SHOULDER',
    'dropdown.highneck': 'HIGH-NECK & LACE SLEEVES',
    'dropdown.minimalist': 'MINIMALIST & ÁO DÀI',
    'common.clickHere': 'Explore',
    'common.address': '3rd Floor, 398 Xa Dan, Dong Da, Hanoi, Vietnam',
    'common.hoursLabel': 'Opening Hours:',
    'common.hoursVal': '09:00 – 21:00 daily (by appointment)',
    'home.introTitle': 'WHERE BRIDAL DREAMS ARE CHERISHED WITH COUTURE GRACE',
    'home.introDesc': 'We curate luxury wedding gowns, traditional bridal Áo Dài, and handcrafted accessories made from imported fabrics and intricate hand-beading so every bride shines uniquely on her wedding day.',
    'home.collectionSub': 'Curated designs from White Rose Limited, White Rose Elegant, Sparkling Dream & Signature Dress',
    'home.splitDesc': 'Discover fairytale ballgowns, regal French lace high-necks, and modern minimalist silk silhouettes.',
    'home.viewAll': 'VIEW ALL',
    'home.serviceSub': 'Experience private bridal styling at our Hanoi Atelier or bespoke made-to-measure with worldwide shipping.',
    'home.banner1Title': 'LUXURY GOWN RENTAL',
    'home.banner1Desc': 'Select from our latest White Rose Limited, Elegant & Sparkling Dream bridal collections',
    'home.banner2Title': 'BESPOKE MADE-TO-MEASURE',
    'home.banner2Desc': 'Custom-tailored to your personal measurements — Worldwide shipping available',
    'home.banner3Desc': 'Exclusive one-on-one bridal appointment in our private Hanoi showroom with dedicated stylists',
    'home.val1': 'Bespoke couture crafted with imported fabrics & intricate hand-beading',
    'home.val2': 'International consultation & shipping via WhatsApp / Zalo +84 94 151 86 88',
    'home.val3': 'Private 1:1 appointments • 94% recommended by brides on Facebook',
    'home.showroomHotline': 'Fitting Hotline:',
    'home.showroomBespoke': 'Bespoke / WhatsApp / Zalo:',
    'home.bookFitting': 'BOOK A FITTING',
    'home.viewMap': 'VIEW MAP',
    'collection.tag': 'WHITE ROSE BRIDAL SILHOUETTES',
    'collection.desc': 'Explore our curated wedding dress collections organized by silhouette — click any gown for details or save it to your fitting wishlist.',
    'collection.countSuffix': 'gowns',
    'collection.viewDetail': 'View Details',
    'collection.bookDress': 'Book Fitting',
    'services.tag': 'SERVICES & EXPERIENCE',
    'services.desc': 'An intimate private fitting sanctuary with dedicated stylists in Hanoi, plus bespoke international tailoring.',
    'services.c1Title': 'Luxury Bridal Rental',
    'services.c1Desc': 'Curated gowns from our Limited, Elegant, and Sparkling Dream SS2027 collections, freshly restored and tailored for your celebration.',
    'services.c2Desc': 'Each appointment is reserved exclusively for one bride (+84 94 151 86 88), ensuring privacy, comfort, and personalized styling.',
    'services.c3Title': 'Bespoke & Worldwide Shipping',
    'services.c3Desc': 'Custom made-to-measure gowns shipped worldwide. International brides can reach us anytime via WhatsApp / Zalo at +84 94 151 86 88.',
    'services.c4Title': 'Bridal Áo Dài & Accessories',
    'services.c4Desc': 'Complete your wedding look with handcrafted traditional Vietnamese Áo Dài, cathedral veils, tiaras, and bridal accessories.',
    'brides.tag': 'WHITE ROSE BRIDES',
    'brides.desc': '94% of brides recommend White Rose Bridal after their fitting experience and wedding celebration.',
    'brides.q1': '“Trust me, trying on wedding dresses here will never disappoint you.”',
    'brides.q1Sub': 'Facebook Page Review (94% Recommended)',
    'brides.q2': '“In my pastel pink Signature Dress, the fairytale A-line silhouette and hand-beaded bodice made me feel radiant with every step.”',
    'brides.q2Author': 'Bride Việt Hà',
    'brides.q2Sub': 'Signature Dress • December Wedding',
    'brides.q3': '“Our bride from the Philippines and her groom had a wonderful fitting at White Rose with 2 custom-made luxury gowns tailored to her measurements.”',
    'brides.q3Author': 'International Bride',
    'brides.galleryTag': 'WEDDING DAY MOMENTS',
    'brides.galleryTitle': 'Cherished Wedding Moments of White Rose Brides',
    'brides.seeMoreFb': 'See more on Facebook ↗',
    'booking.tag': 'PRIVATE FITTING APPOINTMENT',
    'booking.title': 'Begin the journey to your dream wedding dress',
    'booking.desc': 'To prepare our Private 1:1 Fitting suite exclusively for you, please book your appointment below or message us via WhatsApp / Zalo.',
    'booking.showroomLabel': 'Hanoi Showroom',
    'booking.hotlineLabel': 'Appointment Hotline',
    'booking.bespokeLabel': 'Bespoke & Worldwide (WhatsApp / Zalo)',
    'booking.fbLabel': 'Official Facebook',
    'booking.formTitle': 'Private Fitting Reservation',
    'booking.nameLabel': 'Full Name: *',
    'booking.namePh': 'Your full name',
    'booking.phoneLabel': 'Phone (WhatsApp / Zalo): *',
    'booking.phonePh': 'e.g. +84 94 151 86 88',
    'booking.fbInputLabel': 'Facebook / Instagram Link',
    'booking.fbInputPh': 'Your social profile link',
    'booking.weddingDateLabel': 'Wedding Date:',
    'booking.linesLabel': 'Collections you wish to try:',
    'booking.lineMinimalist': 'Minimalist & Bridal Áo Dài',
    'booking.serviceNeedsLabel': 'Service you are interested in',
    'booking.srvCustom': 'Custom Bespoke Design',
    'booking.srvBespoke': 'Made-to-Measure',
    'booking.srvRental': 'Luxury Gown Rental',
    'booking.silhouetteLabel': 'Preferred silhouettes',
    'booking.silMermaid': 'Mermaid',
    'booking.silSheath': 'Soft Sheath',
    'booking.silAline': 'A-Line',
    'booking.silBallgown': 'Ballgown',
    'booking.moodLabel': 'Preferred bridal style',
    'booking.moodSimple': 'Minimalist Satin',
    'booking.moodLace': 'Delicate Lace',
    'booking.moodSparkle': 'Sparkling Couture',
    'booking.visitDateLabel': 'Preferred Fitting Date *',
    'booking.visitTimeLabel': 'Preferred Time',
    'booking.timeMorning': 'Morning',
    'booking.timeNoon': 'Noon',
    'booking.timeAfternoon': 'Afternoon',
    'booking.timeEvening': 'Evening',
    'booking.fileLabel': 'Share photos of gowns you love so our stylists can prepare them or similar designs before your appointment',
    'booking.fileHint': 'Up to 3 photos (automatically compressed before sending).',
    'booking.notesPh': 'Additional notes or dress names you wish to try...',
    'booking.submit': 'Submit Appointment Request',
    'footer.tagline': 'Where bridal dreams are cherished with elegance and couture craftsmanship.',
    'footer.showroomLabel': 'Showroom:',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Rental & Bespoke Terms',
    'footer.copyright': '© 2026 White Rose Bridal. Crafted for your timeless day.',
    'faq.tag': 'QUICK ANSWERS',
    'faq.title': 'FREQUENTLY ASKED QUESTIONS',
    'faq.sub': 'Helpful details brides often ask before booking a private fitting or bespoke gown at White Rose Bridal.',
    'faq.q1': 'Is there a fee for a Private 1:1 Fitting at White Rose Bridal?',
    'faq.a1': 'No, our Private 1:1 Fitting consultation at our Hanoi showroom (3rd Floor, 398 Xa Dan) is complimentary. Simply book in advance so our stylists can reserve the suite and prepare your favorite gowns.',
    'faq.q2': 'How far in advance should I book a rental or bespoke gown?',
    'faq.a2': 'For luxury rentals, we recommend visiting 1–3 months before your wedding to secure your preferred gown. For bespoke made-to-measure designs, couture crafting takes 4–8 weeks depending on hand-beading.',
    'faq.q3': 'Are alterations included when renting a wedding dress?',
    'faq.a3': 'Yes. 3–5 days before your wedding, our atelier tailors the gown to your exact measurements and steams it fresh before handover.',
    'faq.q4': 'How does bespoke tailoring & worldwide shipping work for international brides?',
    'faq.a4': 'Message us your wedding date and favorite silhouettes via WhatsApp/Zalo (+84 94 151 86 88). Our stylist guides you through remote measurements via video call and shares detailed photos & videos of your finished gown before international courier dispatch (DHL/FedEx).',
    'faq.q5': 'What are your showroom opening hours?',
    'faq.a5': 'Our Hanoi Atelier is open 09:00 – 21:00 daily (including weekends) by Private 1:1 appointment to guarantee an intimate experience.',
    'privacy.tag': 'LEGAL & PRIVACY',
    'privacy.title': 'PRIVACY POLICY',
    'privacy.updated': 'Last updated: 2026 • White Rose Bridal Hanoi',
    'privacy.s1Title': '1. Information We Collect',
    'privacy.s1Body': 'When you request a Private 1:1 Fitting or contact us through our website, we only collect information you voluntarily provide: full name, phone number (WhatsApp/Zalo), optional social profile link, wedding date, preferred fitting time, style preferences, and reference dress photos.',
    'privacy.s2Title': '2. How We Use Your Information',
    'privacy.s2Body': 'Your details are used strictly to confirm appointments, prepare selected gowns at our Hanoi showroom, coordinate bespoke tailoring or international delivery, and provide bridal care before and after your wedding.',
    'privacy.s3Title': '3. Data Protection & Confidentiality',
    'privacy.s3Body': 'White Rose Bridal never sells, rents, or shares your personal data with third parties for marketing. Booking details and reference images are stored securely and accessed only by our bridal stylists.',
    'privacy.s4Title': '4. Local Storage & Analytics',
    'privacy.s4Body': 'We use browser localStorage to remember your saved Wishlist and language preference (VI/EN). If analytics tools (Google Analytics / Meta Pixel) are enabled, data is used solely in aggregated anonymous form to improve website experience.',
    'privacy.s5Title': '5. Your Rights to Update or Delete Data',
    'privacy.s5Body': 'You may request to review, update, or delete your booking details and uploaded photos at any time by contacting WhatsApp/Zalo +84 94 151 86 88 or emailing afatuyetnhung@gmail.com.',
    'terms.tag': 'SERVICE POLICY',
    'terms.title': 'RENTAL & BESPOKE TERMS',
    'terms.updated': 'Applicable to Hanoi Showroom Fittings & Worldwide Shipping',
    'terms.s1Title': '1. Private 1:1 Fitting Appointments',
    'terms.s1Body': 'Each appointment slot is reserved exclusively for one bride with a dedicated stylist. Please book in advance via our website or WhatsApp/Zalo +84 94 151 86 88, and notify us at least 4 hours ahead if you need to reschedule.',
    'terms.s2Title': '2. Luxury Rental & Alterations',
    'terms.s2Body': 'Rental gowns are exclusively reserved for your wedding date upon deposit confirmation. 3–5 days before your ceremony, our tailors adjust the gown to fit your measurements and press it fresh. Gowns should be returned on the agreed return date.',
    'terms.s3Title': '3. Bespoke Made-to-Measure Gowns',
    'terms.s3Body': 'Handcrafted bespoke gowns require 4–8 weeks depending on lace and crystal work. The process includes design consultation, measurement session (in-studio or guided remote video call), fitting checks, and final couture finishing.',
    'terms.s4Title': '4. Worldwide Shipping',
    'terms.s4Body': 'We offer protective couture packaging and express international shipping (DHL/FedEx) to the US, Australia, Europe, Japan, the Philippines, and beyond. Detailed photos and videos of your completed gown are sent for approval prior to dispatch.',
    'float.zalo': 'Chat Zalo',
    'modal.bookThis': 'Book Fitting for This Gown',
    'modal.saveWish': 'Save to Wishlist',
    'modal.savedWish': 'Saved in Wishlist',
    'wishlist.title': 'Saved Wedding Gowns',
    'wishlist.bookSaved': 'Book Fitting for Saved Gowns',
    'wishlist.empty': 'Your wishlist is empty. Tap the heart icon on any gown you love!',
    'video.playing': 'Playing Lookbook Preview',
    'video.watchFb': 'Watch Original Reel on Facebook ↗',
    'video.stop': 'Stop',
  },
};

let currentLang = localStorage.getItem('whiterose_lang') === 'en' ? 'en' : 'vi';
let DRESSES = [];
let STYLE_GROUPS = [];
let VIDEOS = [];
let wishlist = JSON.parse(localStorage.getItem('whiterose_wishlist') || '[]');
let activeModalDressId = null;
let currentStyleGroup = 'all';
let activeVideoId = null;

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.vi[key] || key;
}

function localized(obj, field) {
  if (!obj) return '';
  if (currentLang === 'en' && obj[`${field}_en`]) {
    return obj[`${field}_en`];
  }
  return obj[field] || '';
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'vi';
  localStorage.setItem('whiterose_lang', currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.placeholder = t(key);
  });

  renderStyleNavigation();
  renderHomeLookbook();
  renderDresses();
  renderVideos();
  updateWishlistUI();
  if (activeModalDressId) openDressModal(activeModalDressId, true);
  requestAnimationFrame(updateGlassSliderPosition);
  requestAnimationFrame(updateFilterGlassSlider);
}

// =========================================================================
// ĐO LƯỜNG (GA4 & META PIXEL)
// =========================================================================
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

// =========================================================================
// TẢI DỮ LIỆU TỪ CMS (data/catalog.json)
// =========================================================================
async function loadCatalog() {
  try {
    const res = await fetch('data/catalog.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    STYLE_GROUPS = Array.isArray(data.styleGroups) ? data.styleGroups : [];
    DRESSES = (Array.isArray(data.dresses) ? data.dresses : []).filter((d) => d.active !== false);
    VIDEOS = Array.isArray(data.videos) ? data.videos : [];
  } catch (err) {
    console.warn('Could not load data/catalog.json:', err);
  }
}

// =========================================================================
// RENDER CÁC THÀNH PHẦN
// =========================================================================
function renderHomeLookbook() {
  const track = document.getElementById('homeCollectionTrack');
  if (!track || !DRESSES.length) return;
  const loopList = [...DRESSES, ...DRESSES];
  track.innerHTML = loopList.map(
    (d) => `
    <div class="lookbook-slide" data-home-detail="${d.id}" role="button" tabindex="0">
      <div class="lookbook-media">
        <img src="${d.image}" alt="${d.name}" loading="lazy" />
      </div>
      <div class="lookbook-caption">
        ${d.name}
        <span>${localized(d, 'categoryLabel')}</span>
      </div>
    </div>
  `
  ).join('');
  if (homeCarouselController) {
    homeCarouselController.refresh();
  } else {
    homeCarouselController = createSpotlightCarousel({
      track,
      prevBtn: document.getElementById('homeSliderPrev'),
      nextBtn: document.getElementById('homeSliderNext'),
      itemSelector: '.lookbook-slide',
      speedPxPerSec: 42,
      isModalOpen: () => Boolean(dressModal?.classList.contains('open')),
      onSelect: (slide) => {
        if (slide.dataset.homeDetail) openDressModal(slide.dataset.homeDetail);
      },
    });
  }
}

function renderStyleNavigation() {
  if (!STYLE_GROUPS.length) return;

  // 1. Tự động cập nhật Dropdown "Bộ Sưu Tập" trên Header ở mọi trang
  const dropdownMenu = document.querySelector('#collectionDropdown .dropdown-menu');
  if (dropdownMenu) {
    dropdownMenu.innerHTML = [
      `<a href="collection.html" class="dropdown-item ${currentStyleGroup === 'all' ? 'active' : ''}" data-style-link="all">${t('dropdown.all')}</a>`,
      ...STYLE_GROUPS.map(
        (g) =>
          `<a href="collection.html?style=${encodeURIComponent(g.id)}" class="dropdown-item ${currentStyleGroup === g.id ? 'active' : ''}" data-style-link="${g.id}">${localized(g, 'title').toUpperCase()}</a>`
      ),
    ].join('');
  }

  // 2. Tự động cập nhật thanh lọc kiểu dáng trên trang collection.html
  const filterBar = document.getElementById('styleFilterBar');
  if (filterBar) {
    filterBar.innerHTML = [
      `<span class="filter-glass-slider" aria-hidden="true"></span>`,
      `<button type="button" class="filter-pill ${currentStyleGroup === 'all' ? 'active' : ''}" data-style-filter="all">${t('dropdown.all')}</button>`,
      ...STYLE_GROUPS.map(
        (g) =>
          `<button type="button" class="filter-pill ${currentStyleGroup === g.id ? 'active' : ''}" data-style-filter="${g.id}">${localized(g, 'title').toUpperCase()}</button>`
      ),
    ].join('');
    requestAnimationFrame(updateFilterGlassSlider);
  }
}

function normalizeKey(str) {
  return String(str || '').trim().toLowerCase();
}

function dressMatchesGroup(dress, group) {
  const dressGroup = normalizeKey(dress.group);
  if (!dressGroup) return false;
  return (
    dressGroup === normalizeKey(group.id) ||
    dressGroup === normalizeKey(group.title) ||
    (group.title_en && dressGroup === normalizeKey(group.title_en))
  );
}

function renderDresses() {
  const container = document.getElementById('styleGroupsContainer');
  if (!container || !STYLE_GROUPS.length) return;

  const groupsToShow =
    currentStyleGroup === 'all'
      ? STYLE_GROUPS
      : STYLE_GROUPS.filter((g) => g.id === currentStyleGroup);

  container.innerHTML = groupsToShow
    .map((g) => {
      const items = DRESSES.filter((d) => dressMatchesGroup(d, g));
      const emptyMsg =
        currentLang === 'en'
          ? 'New gowns for this collection are coming soon.'
          : 'Các thiết kế mới trong bộ sưu tập này đang được cập nhật.';
      return `
      <div class="style-group-block" id="group-${g.id}">
        <div class="style-group-header">
          <div>
            <h3>${localized(g, 'title')}</h3>
            <p>${localized(g, 'subtitle')}</p>
          </div>
          <span class="style-group-count">${items.length} ${t('collection.countSuffix')}</span>
        </div>
        ${
          items.length === 0
            ? `<p style="color:#666666;font-size:14px;padding:12px 0;">${emptyMsg}</p>`
            : `<div class="collection-grid">
          ${items
            .map((dress) => {
              const isSaved = wishlist.includes(dress.id);
              return `
              <article class="dress-card">
                <div class="dress-thumb">
                  <img src="${dress.image}" alt="${dress.name}" loading="lazy" data-detail="${dress.id}" style="cursor:pointer;" />
                  <span class="dress-tag">${localized(dress, 'categoryLabel')}</span>
                  <button
                    class="card-wish-btn ${isSaved ? 'active' : ''}"
                    data-wish="${dress.id}"
                    aria-label="Save ${dress.name}"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                </div>
                <div class="dress-body">
                  <h3>${dress.name}</h3>
                  <div class="dress-silhouette">${localized(dress, 'silhouette')}</div>
                  <p class="dress-desc">${localized(dress, 'description')}</p>
                  <div class="dress-footer">
                    <button class="btn btn-outline-dark btn-sm" data-detail="${dress.id}">${t('collection.viewDetail')}</button>
                    <button class="btn btn-dark btn-sm" data-style-book="${dress.name}">${t('collection.bookDress')}</button>
                  </div>
                </div>
              </article>
            `;
            })
            .join('')}
        </div>`
        }
      </div>
    `;
    })
    .join('');
}

function renderVideos() {
  const videoGrid = document.getElementById('videoGrid');
  if (!videoGrid || !VIDEOS.length) return;

  videoGrid.innerHTML = VIDEOS.map((v) => {
    const title = localized(v, 'title');
    const isPlaying = activeVideoId === v.id;
    return `
      <article class="video-card">
        ${
          isPlaying
            ? v.embedUrl
              ? `
                <div class="video-inline-player">
                  <iframe class="video-embed-frame" src="${v.embedUrl}" title="${title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
                </div>
              `
              : `
                <div class="video-inline-player">
                  <img src="${v.poster}" alt="${title}" />
                  <div class="video-player-bar">
                    <span>${t('video.playing')}</span>
                    <div class="video-player-actions">
                      <a href="${v.reelUrl}" target="_blank" rel="noopener noreferrer" class="video-fb-link">${t('video.watchFb')}</a>
                      <button type="button" class="video-close-inline" data-stop-video="${v.id}">${t('video.stop')}</button>
                    </div>
                  </div>
                </div>
              `
            : `
            <div class="video-thumb" data-play-video="${v.id}" role="button" tabindex="0" aria-label="${title}">
              <img src="${v.poster}" alt="${title}" loading="lazy" />
              <button type="button" class="video-play-btn" aria-label="Play video">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="currentColor">
                  <polygon points="28,18 62,40 28,62"></polygon>
                </svg>
              </button>
            </div>
          `
        }
        <h2 class="video-title">${title}</h2>
      </article>
    `;
  }).join('');
}

// =========================================================================
// WISHLIST & MODAL CHI TIẾT VÁY
// =========================================================================
const wishlistCount = document.getElementById('wishlistCount');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistItems = document.getElementById('wishlistItems');
const dressModal = document.getElementById('dressModal');

function updateWishlistUI() {
  localStorage.setItem('whiterose_wishlist', JSON.stringify(wishlist));
  if (wishlistCount) wishlistCount.textContent = wishlist.length;
  if (!wishlistItems) return;

  const savedDresses = DRESSES.filter((d) => wishlist.includes(d.id));
  if (savedDresses.length === 0) {
    wishlistItems.innerHTML = `<p style="color:#66605a;text-align:center;margin-top:40px;">${t('wishlist.empty')}</p>`;
  } else {
    wishlistItems.innerHTML = savedDresses
      .map(
        (d) => `
      <div class="wish-item">
        <img src="${d.image}" alt="${d.name}" />
        <div class="wish-item-info">
          <h4>${d.name}</h4>
          <span>${localized(d, 'categoryLabel')}</span>
        </div>
        <button class="remove-wish" data-remove="${d.id}" aria-label="Remove">&times;</button>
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

function openDressModal(id, silent = false) {
  if (!dressModal) return;
  const dress = DRESSES.find((d) => d.id === id);
  if (!dress) return;
  activeModalDressId = id;

  document.getElementById('modalImg').src = dress.image;
  document.getElementById('modalImg').alt = dress.name;
  document.getElementById('modalCategory').textContent = localized(dress, 'categoryLabel');
  document.getElementById('modalTitle').textContent = dress.name;
  document.getElementById('modalDesc').textContent = localized(dress, 'description');
  const specsList = (currentLang === 'en' && Array.isArray(dress.specs_en) && dress.specs_en.length)
    ? dress.specs_en
    : (dress.specs || []);
  document.getElementById('modalSpecs').innerHTML = specsList.map((s) => `<li>${s}</li>`).join('');

  const wishBtn = document.getElementById('modalWishBtn');
  if (wishBtn) {
    wishBtn.textContent = wishlist.includes(id) ? t('modal.savedWish') : t('modal.saveWish');
  }

  dressModal.classList.add('open');
  dressModal.setAttribute('aria-hidden', 'false');
  if (!silent) {
    trackEvent('view_item', { item_id: dress.id, item_name: dress.name, item_category: dress.categoryLabel });
  }
}

function closeDressModal() {
  if (!dressModal) return;
  dressModal.classList.remove('open');
  dressModal.setAttribute('aria-hidden', 'true');
  activeModalDressId = null;
}

function goToBookingWithNote(dressText) {
  const url = dressText ? `booking.html?dress=${encodeURIComponent(dressText)}` : 'booking.html';
  window.location.href = url;
}

// =========================================================================
// SỰ KIỆN GIAO DIỆN CHUNG
// =========================================================================
document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
mobileMenuBtn?.addEventListener('click', () => {
  mainNav?.classList.toggle('open');
});

const collectionDropdown = document.getElementById('collectionDropdown');
collectionDropdown?.querySelector('.has-dropdown')?.addEventListener('click', (e) => {
  if (window.innerWidth <= 1060) {
    e.preventDefault();
    e.stopPropagation();
    const isOpen = collectionDropdown.classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
});

// Bộ lọc kiểu dáng trên trang collection.html
function selectStyleGroup(groupId, updateUrl = true) {
  currentStyleGroup = groupId || 'all';
  document.querySelectorAll('.filter-pill[data-style-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.styleFilter === currentStyleGroup);
  });
  document.querySelectorAll('.dropdown-item[data-style-link]').forEach((item) => {
    item.classList.toggle('active', item.dataset.styleLink === currentStyleGroup);
  });
  if (updateUrl && document.body.dataset.page === 'collection') {
    const nextUrl = currentStyleGroup === 'all' ? 'collection.html' : `collection.html?style=${encodeURIComponent(currentStyleGroup)}`;
    history.replaceState(null, '', nextUrl);
  }
  renderDresses();
  requestAnimationFrame(() => updateFilterGlassSlider(updateUrl));
}

document.getElementById('styleFilterBar')?.addEventListener('click', (e) => {
  const pill = e.target.closest('[data-style-filter]');
  if (pill) selectStyleGroup(pill.dataset.styleFilter, true);
});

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
    goToBookingWithNote(bookTarget.dataset.styleBook);
  }
});

document.getElementById('closeModalBtn')?.addEventListener('click', closeDressModal);
dressModal?.addEventListener('click', (e) => {
  if (e.target === dressModal) closeDressModal();
});

document.getElementById('modalWishBtn')?.addEventListener('click', () => {
  if (!activeModalDressId) return;
  toggleWishlist(activeModalDressId);
  const wishBtn = document.getElementById('modalWishBtn');
  if (wishBtn) {
    wishBtn.textContent = wishlist.includes(activeModalDressId) ? t('modal.savedWish') : t('modal.saveWish');
  }
});

document.getElementById('modalBookBtn')?.addEventListener('click', () => {
  const dress = DRESSES.find((d) => d.id === activeModalDressId);
  closeDressModal();
  goToBookingWithNote(dress ? `${dress.name} (${dress.categoryLabel})` : '');
});

// Wishlist Drawer
document.getElementById('openWishlistBtn')?.addEventListener('click', () => {
  wishlistDrawer?.classList.add('open');
  wishlistDrawer?.setAttribute('aria-hidden', 'false');
});

document.getElementById('closeWishlistBtn')?.addEventListener('click', () => {
  wishlistDrawer?.classList.remove('open');
  wishlistDrawer?.setAttribute('aria-hidden', 'true');
});

wishlistDrawer?.addEventListener('click', (e) => {
  if (e.target === wishlistDrawer) {
    wishlistDrawer.classList.remove('open');
    wishlistDrawer.setAttribute('aria-hidden', 'true');
  }
  const removeBtn = e.target.closest('[data-remove]');
  if (removeBtn) toggleWishlist(removeBtn.dataset.remove);
});

document.getElementById('bookWishlistBtn')?.addEventListener('click', () => {
  const savedNames = DRESSES.filter((d) => wishlist.includes(d.id)).map((d) => d.name);
  wishlistDrawer?.classList.remove('open');
  goToBookingWithNote(savedNames.join(', '));
});

// =========================================================================
// SPOTLIGHT AUTO-GLIDE CAROUSEL (COLLECTION 2027 & REAL BRIDES)
// =========================================================================
let homeCarouselController = null;
let bridesCarouselController = null;

function createSpotlightCarousel({
  track,
  prevBtn,
  nextBtn,
  itemSelector,
  speedPxPerSec = 42,
  isModalOpen = () => false,
  onSelect = () => {},
}) {
  if (!track) return null;
  const wrap = track.closest('.calla-slider-wrap');
  const isTouchEnv = () => window.matchMedia('(hover: none), (pointer: coarse)').matches;

  let isDragging = false;
  let isTouching = false;
  let isHovered = false;
  let autoScrollPausedUntil = 0;
  let rafId = null;
  let virtualScrollX = track.scrollLeft || 0;
  let wasPaused = false;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchSwipedHorizontally = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragMoved = false;
  let activeSpotlight = null;
  let centerSyncTimer = null;
  let manualSpotlightUntil = 0;

  function setSpotlight(el) {
    if (activeSpotlight === el) return;
    if (activeSpotlight) activeSpotlight.classList.remove('is-spotlight');
    activeSpotlight = el || null;
    if (activeSpotlight) {
      activeSpotlight.classList.add('is-spotlight');
      track.classList.add('has-spotlight');
    } else {
      track.classList.remove('has-spotlight');
    }
  }

  function spotlightCenterSlide() {
    const slides = track.querySelectorAll(itemSelector);
    if (!slides.length) return;
    const trackRect = track.getBoundingClientRect();
    if (!trackRect.width) return;
    const centerX = trackRect.left + trackRect.width / 2;
    let best = null;
    let bestDist = Infinity;
    slides.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.right < trackRect.left - 40 || r.left > trackRect.right + 40) return;
      const dist = Math.abs(r.left + r.width / 2 - centerX);
      if (dist < bestDist) {
        bestDist = dist;
        best = s;
      }
    });
    if (best) setSpotlight(best);
  }

  function startLoop() {
    if (rafId) return;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(Math.max(now - lastTime, 0), 250);
      lastTime = now;

      const paused =
        isDragging ||
        isTouching ||
        isHovered ||
        isModalOpen() ||
        Date.now() < autoScrollPausedUntil;

      if (paused) {
        wasPaused = true;
      } else {
        if (wasPaused) {
          virtualScrollX = track.scrollLeft;
          wasPaused = false;
        }
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll > 4) {
          virtualScrollX += (dt / 1000) * speedPxPerSec;
          const half = track.scrollWidth / 2;
          if (half > 0 && virtualScrollX >= half) {
            virtualScrollX -= half;
          }
          track.scrollLeft = virtualScrollX;
        }
        if (isTouchEnv() && Date.now() >= manualSpotlightUntil) {
          spotlightCenterSlide();
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  // Desktop hover: lift exact hovered card & pause glide
  track.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const slide = e.target.closest(itemSelector);
    if (slide) {
      isHovered = true;
      setSpotlight(slide);
    }
  });

  track.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || isDragging) return;
    const slide = e.target.closest(itemSelector);
    if (slide && slide !== activeSpotlight) {
      isHovered = true;
      setSpotlight(slide);
    }
  });

  wrap?.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') isHovered = true;
  });

  wrap?.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') {
      isHovered = false;
      setSpotlight(null);
    }
  });

  // Mobile / Touch: immediately lift touched card, and update center card during swipe
  track.addEventListener('touchstart', (e) => {
    isTouching = true;
    touchSwipedHorizontally = false;
    touchStartX = e.touches[0]?.clientX || 0;
    touchStartY = e.touches[0]?.clientY || 0;
    const touchedSlide = e.target.closest(itemSelector);
    if (touchedSlide) {
      setSpotlight(touchedSlide);
      manualSpotlightUntil = Date.now() + 1800;
    }
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    const cx = e.touches[0]?.clientX || 0;
    const cy = e.touches[0]?.clientY || 0;
    if (Math.abs(cx - touchStartX) > 10 && Math.abs(cx - touchStartX) >= Math.abs(cy - touchStartY) * 0.7) {
      touchSwipedHorizontally = true;
      manualSpotlightUntil = 0;
      spotlightCenterSlide();
    }
  }, { passive: true });

  const onTouchEnd = () => {
    isTouching = false;
    if (touchSwipedHorizontally) {
      autoScrollPausedUntil = Date.now() + 1400;
      touchSwipedHorizontally = false;
      clearTimeout(centerSyncTimer);
      centerSyncTimer = setTimeout(spotlightCenterSlide, 180);
    } else {
      autoScrollPausedUntil = Date.now() + 1200;
    }
  };

  track.addEventListener('touchend', onTouchEnd, { passive: true });
  track.addEventListener('touchcancel', onTouchEnd, { passive: true });

  track.addEventListener('scroll', () => {
    if ((isTouching || isTouchEnv() || Date.now() < autoScrollPausedUntil) && Date.now() >= manualSpotlightUntil) {
      if (!isHovered) spotlightCenterSlide();
    }
  }, { passive: true });

  // Desktop mouse drag
  track.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragMoved = false;
    dragStartX = e.pageX;
    dragStartScroll = track.scrollLeft;
    track.classList.add('dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.pageX - dragStartX;
    if (Math.abs(dx) > 5) dragMoved = true;
    track.scrollLeft = dragStartScroll - dx;
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove('dragging');
  });

  // Click & Keyboard activation
  track.addEventListener('click', (e) => {
    if (dragMoved) {
      dragMoved = false;
      return;
    }
    const slide = e.target.closest(itemSelector);
    if (slide) {
      setSpotlight(slide);
      onSelect(slide);
    }
  });

  track.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const slide = e.target.closest(itemSelector);
    if (!slide) return;
    e.preventDefault();
    setSpotlight(slide);
    onSelect(slide);
  });

  // Prev / Next arrow buttons
  prevBtn?.addEventListener('click', () => {
    autoScrollPausedUntil = Date.now() + 1500;
    manualSpotlightUntil = 0;
    if (track.scrollLeft <= 10) {
      const half = track.scrollWidth / 2;
      if (half > 0) track.scrollLeft = half;
    }
    const stepPx = Math.max(260, Math.round(track.clientWidth * 0.36));
    track.scrollBy({ left: -stepPx, behavior: 'smooth' });
    clearTimeout(centerSyncTimer);
    centerSyncTimer = setTimeout(spotlightCenterSlide, 380);
  });

  nextBtn?.addEventListener('click', () => {
    autoScrollPausedUntil = Date.now() + 1500;
    manualSpotlightUntil = 0;
    const stepPx = Math.max(260, Math.round(track.clientWidth * 0.36));
    track.scrollBy({ left: stepPx, behavior: 'smooth' });
    clearTimeout(centerSyncTimer);
    centerSyncTimer = setTimeout(spotlightCenterSlide, 380);
  });

  function refresh() {
    setSpotlight(null);
    virtualScrollX = track.scrollLeft || 0;
    if (isTouchEnv()) {
      requestAnimationFrame(spotlightCenterSlide);
    }
    startLoop();
  }

  refresh();
  return { refresh, setSpotlight, spotlightCenterSlide };
}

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

// Real Brides Photo Lightbox & Spotlight Carousel
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
let lightboxGallery = [];
let lightboxIndex = 0;

function openLightboxAt(items, index) {
  if (!photoLightbox || !items.length) return;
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

(function initBridesCarousel() {
  const track = document.getElementById('bridePhotosTrack');
  if (!track) return;
  const originals = Array.from(track.querySelectorAll('.bride-slide'));
  if (!originals.length) return;

  const uniqueItems = originals.map((el) => ({
    src: el.dataset.lightbox,
    caption: el.dataset.caption || '',
  }));

  // Duplicate slides once for seamless infinite horizontal glide
  originals.forEach((el) => {
    const clone = el.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  bridesCarouselController = createSpotlightCarousel({
    track,
    prevBtn: document.getElementById('bridesSliderPrev'),
    nextBtn: document.getElementById('bridesSliderNext'),
    itemSelector: '.bride-slide',
    speedPxPerSec: 38,
    isModalOpen: () => Boolean(photoLightbox?.classList.contains('open')),
    onSelect: (slide) => {
      const idx = Number(slide.dataset.brideIndex || 0);
      openLightboxAt(uniqueItems, idx);
    },
  });
})();

document.getElementById('lightboxPrevBtn')?.addEventListener('click', () => openLightboxAt(lightboxGallery, lightboxIndex - 1));
document.getElementById('lightboxNextBtn')?.addEventListener('click', () => openLightboxAt(lightboxGallery, lightboxIndex + 1));
document.getElementById('closeLightboxBtn')?.addEventListener('click', () => {
  photoLightbox?.classList.remove('open');
  photoLightbox?.setAttribute('aria-hidden', 'true');
});
photoLightbox?.addEventListener('click', (e) => {
  if (e.target === photoLightbox) {
    photoLightbox.classList.remove('open');
    photoLightbox.setAttribute('aria-hidden', 'true');
  }
});

// =========================================================================
// FORM ĐẶT LỊCH (TRANG booking.html)
// =========================================================================
function getTodayISO() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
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

function getCheckedValues(name) {
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
}

function compressImageToBase64(file, maxDim = 1000, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Read error'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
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
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        const base64 = canvas.toDataURL('image/jpeg', quality).split(',')[1];
        const safeName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
        resolve({ name: safeName, mimeType: 'image/jpeg', base64 });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function initBookingPage() {
  const bookingForm = document.getElementById('bookingForm');
  if (!bookingForm) return;

  const today = getTodayISO();
  const visitInput = document.getElementById('visitDate');
  const weddingInput = document.getElementById('weddingDate');
  if (visitInput) visitInput.min = today;
  if (weddingInput) weddingInput.min = today;

  // Nhận tham số từ URL (?dress=... hoặc ?service=bespoke)
  const params = new URLSearchParams(window.location.search);
  const dressParam = params.get('dress');
  if (dressParam) {
    const notesInput = document.getElementById('notes');
    if (notesInput) {
      notesInput.value = currentLang === 'en'
        ? `Gowns I wish to try: ${dressParam}`
        : `Mẫu váy muốn thử: ${dressParam}`;
    }
  }
  if (params.get('service') === 'bespoke') {
    document.querySelectorAll('input[name="serviceNeeds"]').forEach((cb) => {
      if (cb.value.includes('May đo')) cb.checked = true;
    });
  }

  const dressFileInput = document.getElementById('dressFile');
  const dressFilePreview = document.getElementById('dressFilePreview');

  dressFileInput?.addEventListener('change', () => {
    if (!dressFilePreview) return;
    const files = Array.from(dressFileInput.files || []);
    dressFilePreview.innerHTML = '';

    if (files.length > MAX_UPLOAD_IMAGES) {
      setFormFeedback(
        currentLang === 'en'
          ? `Please select up to ${MAX_UPLOAD_IMAGES} photos only.`
          : `Nàng chỉ nên chọn tối đa ${MAX_UPLOAD_IMAGES} ảnh mẫu váy để gửi nhanh nhất nhé!`,
        true
      );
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

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('bookingSubmitBtn');

    // 1. Honeypot check
    if (document.getElementById('websiteHp')?.value.trim()) {
      setFormFeedback(currentLang === 'en' ? 'Your request has been received.' : 'Yêu cầu đặt lịch đã được ghi nhận.', false);
      bookingForm.reset();
      return;
    }

    // 2. Cooldown check
    const lastSubmitAt = Number(localStorage.getItem('whiterose_last_booking_ts') || '0');
    if (Date.now() - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
      setFormFeedback(
        currentLang === 'en'
          ? 'Your previous request was just sent. Please wait 30 seconds before sending another.'
          : 'Yêu cầu trước của bạn vừa được gửi. Vui lòng đợi khoảng 30 giây nếu muốn gửi thêm lịch mới nhé!',
        true
      );
      return;
    }

    // 3. Validation
    const rawName = document.getElementById('brideName').value.trim();
    const rawPhone = document.getElementById('phone').value.trim();
    const fbName = document.getElementById('facebookName')?.value.trim();
    const visitDateVal = document.getElementById('visitDate').value;
    const weddingDateVal = document.getElementById('weddingDate').value;

    if (rawName.length < 2) {
      setFormFeedback(currentLang === 'en' ? 'Please enter your full name.' : 'Vui lòng nhập đầy đủ Họ & Tên của bạn.', true);
      document.getElementById('brideName').focus();
      return;
    }
    if (!isValidPhone(rawPhone)) {
      setFormFeedback(
        currentLang === 'en'
          ? 'Please enter a valid phone number (9–15 digits).'
          : 'Số điện thoại chưa đúng định dạng (cần 9–15 chữ số, ví dụ 094 151 86 88).',
        true
      );
      document.getElementById('phone').focus();
      return;
    }
    if (!visitDateVal) {
      setFormFeedback(currentLang === 'en' ? 'Please choose your preferred fitting date.' : 'Vui lòng chọn ngày bạn muốn đến thử váy.', true);
      document.getElementById('visitDate').focus();
      return;
    }
    if (visitDateVal < getTodayISO()) {
      setFormFeedback(
        currentLang === 'en'
          ? 'Fitting date cannot be in the past. Please choose today or later.'
          : 'Ngày thử váy không thể ở trong quá khứ. Vui lòng chọn từ hôm nay trở đi nhé!',
        true
      );
      document.getElementById('visitDate').focus();
      return;
    }

    const rawFiles = Array.from(dressFileInput?.files || []);
    if (rawFiles.length > MAX_UPLOAD_IMAGES) {
      setFormFeedback(
        currentLang === 'en'
          ? `Please select up to ${MAX_UPLOAD_IMAGES} photos only.`
          : `Vui lòng chọn tối đa ${MAX_UPLOAD_IMAGES} ảnh mẫu váy thôi nhé!`,
        true
      );
      return;
    }

    const visitTimes = getCheckedValues('visitTimes');
    const serviceNeeds = getCheckedValues('serviceNeeds');
    const dressLines = getCheckedValues('dressLines');
    const silhouettes = getCheckedValues('silhouettes');
    const styleMoods = getCheckedValues('styleMoods');
    const extraNote = document.getElementById('notes').value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = rawFiles.length
      ? (currentLang === 'en' ? 'Compressing photos & sending...' : 'Đang nén ảnh & gửi...')
      : (currentLang === 'en' ? 'Sending...' : 'Đang gửi...');
    setFormFeedback('', false);

    try {
      const uploadedImages = [];
      for (const file of rawFiles) {
        if (!file.type.startsWith('image/')) continue;
        uploadedImages.push(await compressImageToBase64(file));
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
          if (!navigator.onLine) throw corsOrNetErr;
          await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload),
          });
        }
      }

      localStorage.setItem('whiterose_last_booking_ts', String(Date.now()));
      trackEvent('generate_lead', { service_type: payload.serviceType, has_images: uploadedImages.length > 0 });

      setFormFeedback(
        currentLang === 'en'
          ? `Thank you, ${payload.brideName}! Your Private 1:1 Fitting request for ${payload.visitDate} has been received. Our stylist will confirm via WhatsApp/Zalo shortly (+84 94 151 86 88).`
          : `Cảm ơn nàng dâu ${payload.brideName}! Yêu cầu đặt lịch Private 1:1 Fitting ngày ${payload.visitDate} đã được ghi nhận. White Rose Bridal sẽ liên hệ xác nhận qua SĐT/Zalo trong thời gian sớm nhất (Hotline: 094 151 86 88).`,
        false
      );
      bookingForm.reset();
      if (dressFilePreview) dressFilePreview.innerHTML = '';
    } catch (err) {
      setFormFeedback(
        currentLang === 'en'
          ? 'Unable to send right now. Please check your connection or message us on WhatsApp/Zalo at +84 94 151 86 88.'
          : 'Không thể gửi yêu cầu lúc này (vui lòng kiểm tra kết nối mạng) hoặc gọi/nhắn Zalo trực tiếp Hotline 094 151 86 88 để được hỗ trợ ngay nhé!',
        true
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t('booking.submit');
    }
  });
}

// Track quick contact clicks
document.querySelectorAll('[data-track-contact]').forEach((el) => {
  el.addEventListener('click', () => trackEvent('contact_click', { channel: el.dataset.trackContact }));
});

// =========================================================================
// THANH TAB TRƯỢT KÍNH (LIQUID GLASS SLIDING PILL)
// =========================================================================
let updateGlassSliderPosition = () => {};
let updateFilterGlassSlider = () => {};

function initFilterGlassSlider() {
  const filterBar = document.getElementById('styleFilterBar');
  if (!filterBar) return;
  let ignoreHoverUntil = 0;

  const getSlider = () => {
    let s = filterBar.querySelector('.filter-glass-slider');
    if (!s) {
      s = document.createElement('span');
      s.className = 'filter-glass-slider';
      s.setAttribute('aria-hidden', 'true');
      filterBar.prepend(s);
    }
    return s;
  };

  const moveTo = (pillEl) => {
    const slider = getSlider();
    if (!pillEl || !pillEl.offsetWidth) {
      slider.style.opacity = '0';
      return;
    }
    slider.style.width = `${pillEl.offsetWidth}px`;
    slider.style.height = `${pillEl.offsetHeight}px`;
    slider.style.transform = `translate3d(${pillEl.offsetLeft}px, ${pillEl.offsetTop}px, 0)`;
    slider.style.opacity = '1';
  };

  updateFilterGlassSlider = (scrollIntoView = false) => {
    const activePill = filterBar.querySelector('.filter-pill.active');
    moveTo(activePill);
    if (scrollIntoView && activePill && filterBar.scrollWidth > filterBar.clientWidth + 4) {
      ignoreHoverUntil = Date.now() + 700;
      activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  filterBar.addEventListener('pointerover', (e) => {
    if (
      e.pointerType !== 'mouse' ||
      Date.now() < ignoreHoverUntil ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const pill = e.target.closest('.filter-pill');
    if (pill) moveTo(pill);
  });

  filterBar.addEventListener('focusin', (e) => {
    if (Date.now() < ignoreHoverUntil) return;
    const pill = e.target.closest('.filter-pill');
    if (pill) moveTo(pill);
  });

  filterBar.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') updateFilterGlassSlider(false);
  });

  filterBar.addEventListener('focusout', () => {
    requestAnimationFrame(() => {
      if (!filterBar.contains(document.activeElement)) {
        updateFilterGlassSlider(false);
      }
    });
  });

  window.addEventListener('resize', () => requestAnimationFrame(() => updateFilterGlassSlider(false)));
  document.fonts?.ready?.then(() => requestAnimationFrame(() => updateFilterGlassSlider(false)));
  requestAnimationFrame(() => updateFilterGlassSlider(false));
}

function initGlassNavSlider() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  let slider = nav.querySelector('.nav-glass-slider');
  if (!slider) {
    slider = document.createElement('span');
    slider.className = 'nav-glass-slider';
    slider.setAttribute('aria-hidden', 'true');
    nav.prepend(slider);
  }

  function moveTo(tabEl) {
    if (!tabEl || window.innerWidth <= 1060) {
      slider.style.opacity = '0';
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const tabRect = tabEl.getBoundingClientRect();
    if (!tabRect.width) return;
    slider.style.width = `${tabRect.width}px`;
    slider.style.transform = `translateX(${tabRect.left - navRect.left}px)`;
    slider.style.opacity = '1';
  }

  updateGlassSliderPosition = () => {
    const activeTab = nav.querySelector('.nav-tab.active');
    moveTo(activeTab);
  };

  nav.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('mouseenter', () => moveTo(tab));
    tab.addEventListener('focus', () => moveTo(tab));
  });

  nav.addEventListener('mouseleave', () => updateGlassSliderPosition());
  window.addEventListener('resize', () => requestAnimationFrame(updateGlassSliderPosition));

  // Vertical glass slider inside dropdown menu
  const dropdownMenu = nav.querySelector('.dropdown-menu');
  if (dropdownMenu) {
    const getDropSlider = () => {
      let s = dropdownMenu.querySelector('.dropdown-glass-slider');
      if (!s) {
        s = document.createElement('span');
        s.className = 'dropdown-glass-slider';
        s.setAttribute('aria-hidden', 'true');
        dropdownMenu.prepend(s);
      }
      return s;
    };

    const moveDropTo = (itemEl) => {
      const dropSlider = getDropSlider();
      if (!itemEl || window.innerWidth <= 1060) {
        dropSlider.style.opacity = '0';
        return;
      }
      const menuRect = dropdownMenu.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      if (!itemRect.height) return;
      dropSlider.style.height = `${itemRect.height}px`;
      dropSlider.style.transform = `translateY(${itemRect.top - menuRect.top}px)`;
      dropSlider.style.opacity = '1';
    };

    const resetDropToActive = () => {
      const activeItem = dropdownMenu.querySelector('.dropdown-item.active') || dropdownMenu.querySelector('.dropdown-item');
      moveDropTo(activeItem);
    };

    dropdownMenu.addEventListener('mouseover', (e) => {
      const item = e.target.closest('.dropdown-item');
      if (item) moveDropTo(item);
    });
    dropdownMenu.addEventListener('mouseleave', resetDropToActive);
    nav.querySelector('.nav-dropdown')?.addEventListener('mouseenter', () => {
      requestAnimationFrame(resetDropToActive);
    });
  }

  requestAnimationFrame(updateGlassSliderPosition);
}

// =========================================================================
// KHỞI CHẠY ỨNG DỤNG
// =========================================================================
async function bootstrap() {
  initAnalytics();
  initGlassNavSlider();
  initFilterGlassSlider();
  await loadCatalog();

  const params = new URLSearchParams(window.location.search);
  const styleParam = params.get('style');
  if (styleParam && document.body.dataset.page === 'collection') {
    currentStyleGroup = styleParam;
  }

  applyLanguage(currentLang);
  requestAnimationFrame(updateGlassSliderPosition);

  if (document.body.dataset.page === 'collection') {
    selectStyleGroup(currentStyleGroup, false);
    const dressId = params.get('dress');
    if (dressId) openDressModal(dressId);
  }

  initBookingPage();
}

bootstrap();
