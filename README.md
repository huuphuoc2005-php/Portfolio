# GÓC NHÌN // POV — Trang web chia sẻ góc nhìn cá nhân

Trang web cá nhân phong cách **Bold & Expressive Neo-Editorial**, hỗ trợ **song ngữ Việt – Anh**, viết bằng **HTML / CSS / JS thuần** (mở trực tiếp bằng file `index.html` không cần cài đặt hay chạy server).

---

## Tính năng nổi bật

- **Đa dạng định dạng nội dung**: Bài luận dài (`essay`), Ghi chú nhanh (`note`), Sưu tầm sách/phim (`curated`), Dự án cá nhân (`project`), Trích dẫn/Khoảnh khắc (`moment`).
- **Bố cục Bento bất đối xứng & cá tính**: 5 bảng màu thẻ (`paper`, `vermilion`, `volt`, `cobalt`, `ink`), tự động sinh đồ họa bìa SVG sắc nét khi không gắn ảnh ngoài.
- **Song ngữ tức thì (VI / EN)**: Chuyển đổi ngôn ngữ toàn trang và trong modal đọc bài chỉ với 1 cú nhấp.
- **Studio soạn thảo tích hợp ngay trên web**:
  - Thêm / Sửa / Xóa nội dung trực tiếp trong trình duyệt (lưu qua `localStorage`).
  - Hỗ trợ định dạng nhanh trong nội dung: `## Tiêu đề phụ`, `> Trích dẫn nổi bật`, `- Danh sách`.
  - **Xuất thẳng file `content.js` mới** hoặc sao lưu/khôi phục JSON để đưa vào mã nguồn khi deploy.

---

## Cách sử dụng & Tùy biến nhanh

1. **Xem ngay**: Nhấn đúp mở file [`index.html`](index.html) bằng trình duyệt bất kỳ.
2. **Đổi thông tin cá nhân**: Mở [`js/content.js`](js/content.js) và sửa `SITE_CONFIG` (tên tác giả, vai trò, lời giới thiệu, mục "Đang diễn ra / Now", tuyên ngôn cá nhân, liên kết).
3. **Thêm bài viết mới**:
   - **Cách 1 (trực quan)**: Bấm `+ Thêm nội dung` trên web để viết bài -> vào tab `Lưu trữ & Xuất file` -> bấm `Tải xuống content.js` -> chép đè vào `js/content.js`.
   - **Cách 2 (trực tiếp trong code)**: Thêm một object mới vào mảng `INITIAL_ENTRIES` trong [`js/content.js`](js/content.js).
4. **Đưa lên mạng (Deploy miễn phí)**: Kéo cả thư mục dự án lên **Netlify Drop**, **Vercel**, hoặc **GitHub Pages** — không cần bước build.

---

## English Quick Start

1. Open `index.html` directly in any modern browser (works over both `file://` and HTTP).
2. Customize your name, bio, "Now" status, manifesto, and links inside `js/content.js` (`SITE_CONFIG`).
3. Click **+ New Entry** in the header to compose or edit entries visually, then export an updated `content.js` from the **Storage & Export** tab before deploying to GitHub Pages, Netlify, or Vercel.
