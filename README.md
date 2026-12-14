# Proto Team Projects

Repo Git dùng chung cho cả team để lưu toàn bộ thư mục (folder) project của Proto. Repo này là “bộ nhớ online” của team: mỗi project là một folder tự chứa và được Git quản lý phiên bản.

## Cấu trúc

```text
proto-team-projects/
├── README.md
└── Proto Projects/          # Thư mục project của Proto (thêm thư mục này vào Proto)
    ├── <project-id-1>/      # File thiết kế + .open-design/ (hồ sơ project, lịch sử chat)
    └── <project-id-2>/
```

> Thư mục `.open-design/` bên trong mỗi project là dữ liệu chính thức (hồ sơ + lịch sử chat), **được commit lên Git bình thường**. Chỉ các file tạm khi ghi (`*.tmp`) mới bị bỏ qua.

## Cách dùng cho từng member

### Lần đầu (mỗi máy một lần)

1. Clone repo này về máy, ví dụ:

   ```bash
   git clone https://github.com/quctuan/proto-team-projects.git ~/proto-team-projects
   ```

2. Mở Proto → trang **Projects** → bấm **Add folder…** → chọn thư mục `Proto Projects` trong repo vừa clone.
3. (Tuỳ chọn) Vào **Settings → Project locations** và bấm **Make default** cho thư mục trên, để project mới từ nay được tạo thẳng trong repo.

Từ bước này, mọi project trong thư viện dùng chung sẽ tự hiện ra trong Proto sau khi quét, gồm cả lịch sử chat.

### Đồng bộ hằng ngày

- **Đẩy thay đổi lên Git:** trong Proto, nói với Agent “push lên Git”, hoặc vào **Settings → Project locations** bấm **Push to Git**, hoặc chạy:

  ```bash
  od project locations git push
  ```

- **Lấy bản mới nhất từ team:** bấm **Pull latest** trong Settings, hoặc chạy:

  ```bash
  od project locations git pull
  ```

  (Hoặc tự chạy `git pull` trong terminal rồi quay lại Proto bấm **Rescan** ở trang Projects.)

- **Xem trạng thái:** dòng Git dưới mỗi thư mục trong Settings cho biết nhánh hiện tại, số thay đổi chưa đẩy, và khoảng cách so với bản trên Git. Lệnh tương ứng: `od project locations git status`.

### Quy tắc an toàn

- Proto chỉ **pull theo kiểu fast-forward** và **push thông thường**: không bao giờ force-push, không tự ý hợp nhất (merge) khi có xung đột — nếu gặp tình huống đó, Proto dừng lại và báo lỗi để xử lý thủ công.
- Push chỉ gom đúng thư mục `Proto Projects`, không cuốn các file khác trong repo vào commit thay bạn.
- Không commit thư mục dữ liệu nội bộ của máy (`app.sqlite`, cache…) — các thư mục đó nằm ngoài repo này.

## Chuyển máy mới

Clone repo này về máy mới, Add folder thư mục `Proto Projects` trong Proto là thấy lại toàn bộ project của team, không cần export/import thủ công.
