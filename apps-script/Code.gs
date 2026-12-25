/**
 * Google Apps Script cho Form Đặt Lịch White Rose Bridal
 *
 * Tính năng:
 * 1. Lưu thông tin lịch hẹn vào Google Sheets.
 * 2. Lưu ảnh mẫu váy khách tải lên vào thư mục "WhiteRose_Booking_Photos" trên Google Drive
 *    và tự động ghi link ảnh vào cột "Ảnh mẫu (Drive)" trong bảng tính.
 * 3. Gửi thông báo tức thì qua Email khi có lịch hẹn mới.
 * 4. Chặn spam bot cơ bản qua trường honeypot.
 *
 * Cách triển khai:
 * - Mở Google Sheet đặt lịch -> Extensions (Tiện ích mở rộng) -> Apps Script.
 * - Dán toàn bộ code này vào Code.gs -> Lưu.
 * - Bấm Deploy (Triển khai) -> New deployment -> Web app:
 *     + Execute as: Me
 *     + Who has access: Anyone
 * - Sao chép URL Web App và dán vào biến GOOGLE_SHEETS_WEBAPP_URL trong script.js.
 */

const CONFIG = {
  SHEET_NAME: '', // Để trống để dùng sheet đầu tiên
  DRIVE_FOLDER_NAME: 'WhiteRose_Booking_Photos',
  NOTIFY_EMAIL: 'afatuyetnhung@gmail.com', // Email nhận thông báo khi có lịch mới (để trống nếu tắt)
};

function doPost(e) {
  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);

    // Chặn spam bot nếu trường honeypot có giá trị
    if (data.websiteHp && String(data.websiteHp).trim() !== '') {
      return jsonResponse({ ok: true, skipped: true });
    }

    // Kiểm tra trường bắt buộc
    if (!data.brideName || !data.phone || !data.visitDate) {
      return jsonResponse({ ok: false, error: 'Thiếu thông tin bắt buộc' });
    }

    // 1. Lưu ảnh khách gửi lên Google Drive (nếu có)
    const imageLinks = saveUploadedImagesToDrive(data.uploadedImages || [], data.brideName);

    // 2. Ghi dòng mới vào Google Sheet
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = CONFIG.SHEET_NAME ? ss.getSheetByName(CONFIG.SHEET_NAME) : ss.getSheets()[0];

    // Tự tạo dòng tiêu đề nếu sheet đang trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Thời gian gửi',
        'Họ & Tên',
        'Facebook',
        'Số điện thoại',
        'Ngày thử váy',
        'Dịch vụ quan tâm',
        'Ngày cưới',
        'Dòng váy / Phom dáng / Ghi chú',
        'Trạng thái',
        'Ảnh mẫu (Drive)',
      ]);
    } else if (!sheet.getRange(1, 10).getValue()) {
      // Tự thêm tiêu đề cho cột J nếu sheet cũ mới chỉ có 9 cột (A -> I)
      sheet.getRange(1, 10).setValue('Ảnh mẫu (Drive)');
    }

    sheet.appendRow([
      data.submittedAt || new Date().toLocaleString('vi-VN'),
      data.brideName,
      data.facebookLink || '',
      "'" + data.phone, // Giữ số 0 ở đầu SĐT
      data.visitDate,
      data.serviceType || 'Private 1:1 Fitting',
      data.weddingDate || 'Chưa xác định',
      data.notes || '',
      data.status || 'Chờ xác nhận',
      imageLinks.join('\n'),
    ]);

    // 3. Gửi thông báo qua Email
    notifyByEmail(data, imageLinks);

    return jsonResponse({ ok: true, imageCount: imageLinks.length });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function saveUploadedImagesToDrive(images, brideName) {
  if (!Array.isArray(images) || images.length === 0) return [];
  const folder = getOrCreateFolder(CONFIG.DRIVE_FOLDER_NAME);
  const safeBride = String(brideName || 'Bride').replace(/[^\w\u00C0-\u1EF9-]+/g, '_').slice(0, 30);
  const stamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd_HHmmss');
  const links = [];

  images.slice(0, 3).forEach((img, idx) => {
    if (!img || !img.base64) return;
    const bytes = Utilities.base64Decode(img.base64);
    const fileName = `${stamp}_${safeBride}_${idx + 1}.jpg`;
    const blob = Utilities.newBlob(bytes, img.mimeType || 'image/jpeg', fileName);
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    links.push(file.getUrl());
  });

  return links;
}

function getOrCreateFolder(name) {
  const iter = DriveApp.getFoldersByName(name);
  if (iter.hasNext()) return iter.next();
  return DriveApp.createFolder(name);
}

function notifyByEmail(data, imageLinks) {
  if (!CONFIG.NOTIFY_EMAIL) return;
  const subject = `[White Rose Bridal] Lịch thử váy mới: ${data.brideName} - ${data.visitDate}`;
  const body = [
    'Có lịch hẹn Private 1:1 Fitting mới từ website:',
    '',
    `- Cô dâu: ${data.brideName}`,
    `- SĐT/Zalo: ${data.phone}`,
    `- Facebook: ${data.facebookLink || '(không có)'}`,
    `- Ngày thử váy: ${data.visitDate}`,
    `- Dịch vụ: ${data.serviceType || 'Private 1:1 Fitting'}`,
    `- Ngày cưới: ${data.weddingDate || 'Chưa xác định'}`,
    `- Ghi chú: ${data.notes || '(không có)'}`,
    imageLinks.length ? `- Ảnh mẫu khách gửi:\n  ${imageLinks.join('\n  ')}` : '- Ảnh mẫu khách gửi: (không có)',
  ].join('\n');

  MailApp.sendEmail(CONFIG.NOTIFY_EMAIL, subject, body);
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
