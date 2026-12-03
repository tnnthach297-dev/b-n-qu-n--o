/**
 * ============================================================================
 * ROUTINE Studio — Google Sheets Apps Script API (Tầng LITE — ĐÁ WEB)
 * ============================================================================
 *
 * HƯỚNG DẪN CÀI ĐẶT NHANH (2 PHÚT):
 * 1. Tạo một file Google Sheets mới, đặt tên tab (sheet) là: Menu
 * 2. Ở dòng 1 (Header), điền ĐÚNG 7 cột khóa cứng theo chuẩn:
 *      id | tenMon | giaBan | phanLoai | moTa | trangThai | linkAnh
 *    (Có thể thêm các cột mở rộng tùy chọn phía sau:
 *      giaGoc | sizes | colors | chatLieu | rating | sold)
 *    - Cột `trangThai` chỉ dùng 1 trong 4 giá trị:
 *      "Có sẵn", "Bán chạy", "Món mới", "Hết hàng"
 *    - Cột `sizes` (nếu có): ngăn cách bằng dấu phẩy, VD: S,M,L,XL hoặc Free Size
 *    - Cột `colors` (nếu có): dạng "Tên Màu:#HEX | Tên Màu 2:#HEX2"
 *      VD: Trắng Ngà:#F2EFE9 | Đen Than:#1E1E1D
 * 3. Trong Google Sheets, chọn: Tiện ích mở rộng (Extensions) -> Apps Script
 * 4. Xóa code mặc định, dán toàn bộ nội dung file này vào và nhấn Lưu (Ctrl+S).
 * 5. Chọn: Triển khai (Deploy) -> Triển khai mới (New deployment)
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 6. Nhấn Triển khai -> Cấp quyền -> Copy đường link Web App URL (kết thúc bằng /exec)
 * 7. Dán link đó vào biến GOOGLE_SHEETS_API_URL ở đầu file script.js.
 * ============================================================================
 */

var DEFAULT_SHEET_NAME = "Menu";

/**
 * Endpoint GET trả về JSON danh sách sản phẩm theo Schema chuẩn ĐÁ WEB.
 * Hỗ trợ query param tùy chọn: ?sheet=TenTab
 */
function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var requestedSheet = e && e.parameter && e.parameter.sheet ? String(e.parameter.sheet).trim() : DEFAULT_SHEET_NAME;
    var sheet = ss.getSheetByName(requestedSheet) || ss.getSheets()[0];

    if (!sheet) {
      return createJsonResponse({
        ok: false,
        error: "Không tìm thấy trang tính nào trong Google Sheets.",
        items: []
      });
    }

    var values = sheet.getDataRange().getValues();
    if (!values || values.length < 2) {
      return createJsonResponse({
        ok: true,
        sheet: sheet.getName(),
        updatedAt: new Date().toISOString(),
        count: 0,
        items: []
      });
    }

    // Chuẩn hóa dòng tiêu đề (dòng 1)
    var headers = values[0].map(function (cell) {
      return String(cell || "").trim();
    });

    var items = [];
    for (var rowIdx = 1; rowIdx < values.length; rowIdx++) {
      var row = values[rowIdx];
      var record = {};

      for (var colIdx = 0; colIdx < headers.length; colIdx++) {
        var key = headers[colIdx];
        if (!key) continue;
        record[key] = row[colIdx];
      }

      var id = cleanText(record.id);
      var tenMon = cleanText(record.tenMon);

      // Bỏ qua các dòng trống hoàn toàn
      if (!id && !tenMon) continue;

      var item = {
        id: id || "RTN-" + padTwo(rowIdx),
        tenMon: tenMon,
        giaBan: parseVndNumber(record.giaBan),
        phanLoai: cleanText(record.phanLoai) || "Áo thun",
        moTa: cleanText(record.moTa),
        trangThai: normalizeStatus(record.trangThai),
        linkAnh: cleanText(record.linkAnh)
      };

      // Các trường mở rộng tùy chọn (nếu chủ shop có thêm cột trong Google Sheets)
      if (record.giaGoc !== undefined && record.giaGoc !== "") {
        var origPrice = parseVndNumber(record.giaGoc);
        if (origPrice > 0) item.giaGoc = origPrice;
      }

      if (record.sizes !== undefined && String(record.sizes).trim() !== "") {
        item.sizes = parseSizes(record.sizes);
      }

      if (record.colors !== undefined && String(record.colors).trim() !== "") {
        var parsedColors = parseColors(record.colors);
        if (parsedColors.length > 0) item.colors = parsedColors;
      }

      if (record.chatLieu !== undefined && cleanText(record.chatLieu)) {
        item.chatLieu = cleanText(record.chatLieu);
      }

      if (record.rating !== undefined && record.rating !== "") {
        var ratingNum = Number(record.rating);
        if (!isNaN(ratingNum) && ratingNum > 0) item.rating = ratingNum;
      }

      if (record.sold !== undefined && record.sold !== "") {
        var soldNum = parseInt(String(record.sold).replace(/[^\d]/g, ""), 10);
        if (!isNaN(soldNum)) item.sold = soldNum;
      }

      items.push(item);
    }

    return createJsonResponse({
      ok: true,
      sheet: sheet.getName(),
      updatedAt: new Date().toISOString(),
      count: items.length,
      items: items
    });
  } catch (err) {
    return createJsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err),
      items: []
    });
  }
}

/**
 * Helper tạo response JSON chuẩn UTF-8.
 */
function createJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Chuẩn hóa chuỗi văn bản.
 */
function cleanText(val) {
  if (val === null || val === undefined) return "";
  return String(val).trim();
}

/**
 * Chuyển giá bán từ số hoặc chuỗi ("289.000đ", "289,000 VNĐ") sang số nguyên VNĐ.
 */
function parseVndNumber(val) {
  if (typeof val === "number" && !isNaN(val)) return Math.round(val);
  var cleaned = String(val || "").replace(/[^\d]/g, "");
  return cleaned ? parseInt(cleaned, 10) : 0;
}

/**
 * Đảm bảo trangThai khớp đúng 1 trong 4 giá trị chuẩn.
 */
function normalizeStatus(val) {
  var raw = cleanText(val).toLowerCase();
  if (raw === "bán chạy" || raw === "ban chay" || raw === "hot") return "Bán chạy";
  if (raw === "món mới" || raw === "mon moi" || raw === "mới" || raw === "new") return "Món mới";
  if (raw === "hết hàng" || raw === "het hang" || raw === "sold out") return "Hết hàng";
  return "Có sẵn";
}

/**
 * Chuyển chuỗi size ("S, M, L, XL") thành mảng ["S", "M", "L", "XL"].
 */
function parseSizes(val) {
  return String(val)
    .split(/[;,|]/)
    .map(function (s) {
      return s.trim();
    })
    .filter(function (s) {
      return s.length > 0;
    });
}

/**
 * Hỗ trợ 2 định dạng cột colors:
 * 1) JSON array: [{"name":"Trắng Ngà","hex":"#F2EFE9"}]
 * 2) Chuỗi đơn giản: "Trắng Ngà:#F2EFE9 | Đen Than:#1E1E1D"
 */
function parseColors(val) {
  var raw = String(val || "").trim();
  if (!raw) return [];

  if (raw.charAt(0) === "[") {
    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed
          .filter(function (c) {
            return c && c.name && c.hex;
          })
          .map(function (c) {
            return { name: String(c.name).trim(), hex: String(c.hex).trim() };
          });
      }
    } catch (e) {
      // Fall through to pipe format
    }
  }

  return raw
    .split("|")
    .map(function (entry) {
      var parts = entry.split(":");
      if (parts.length < 2) return null;
      var name = parts[0].trim();
      var hex = parts[1].trim();
      if (!name || !hex) return null;
      return { name: name, hex: hex };
    })
    .filter(function (item) {
      return item !== null;
    });
}

function padTwo(n) {
  return n < 10 ? "0" + n : String(n);
}

/**
 * (Tùy chọn) Chạy hàm này 1 lần trong Apps Script Editor để tự động tạo
 * dòng tiêu đề chuẩn trên tab "Menu" nếu Google Sheets đang trống.
 */
function initMenuHeaders() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(DEFAULT_SHEET_NAME) || ss.insertSheet(DEFAULT_SHEET_NAME);
  var headers = [
    "id",
    "tenMon",
    "giaBan",
    "phanLoai",
    "moTa",
    "trangThai",
    "linkAnh",
    "giaGoc",
    "sizes",
    "colors",
    "chatLieu",
    "rating",
    "sold"
  ];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
}
