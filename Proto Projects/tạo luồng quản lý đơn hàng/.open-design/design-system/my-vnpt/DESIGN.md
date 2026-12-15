# My VNPT

> Category: Imported
> Surface: web

Imported design system extracted from `/Users/tuanvq/.t3/projects/proto-dsgn/.tmp/github-design-system-imports/quctuan-design-system-docsite-20261214T115802782Z`.

## Source

- Project path: `/Users/tuanvq/.t3/projects/proto-dsgn/.tmp/github-design-system-imports/quctuan-design-system-docsite-20261214T115802782Z`
- Design system id: `my-vnpt`
- Detected stack: not declared
- Tailwind signals: none detected

## Product Notes

# VNPT Design System
Thư mục này chứa toàn bộ project docsite và các dữ liệu nguồn đã thu thập. Có thể tiếp tục sửa code, nội dung, tokens và chạy website trên laptop mà không đăng nhập ChatGPT, Figma hoặc Vercel.
Website đã xuất bản: https://vnpt-design-system.vercel.app
## Tải từ GitHub
Repository Private: `https://github.com/quctuan/design-system-docsite`. Bản GitHub chứa mã nguồn, snapshot Figma, ZIP token gốc, toàn bộ assets cần cho build, báo cáo và npm cache để build offline trên Mac. `docsite/dist/` và `backups/` được tạo lại từ các file này và không nằm trong Git vì chúng là kết quả sinh ra, có kích thước lớn.
Mở http://localhost:4173. Trên máy khác, nếu npm cache chưa có binary cho hệ điều hành/CPU đó, dùng `npm ci` thay cho lệnh offline. Khi cập nhật Vercel từ repo, đặt Root Directory là `docsite`.
## Nội dung đã lưu
- `docsite/src/`, `docsite/scripts/`: mã nguồn giao diện và bộ sinh website.
- `docsite/source/`: snapshot dữ liệu Figma, component specifications, styles, tokens, aliases, dữ liệu gallery và code tham chiếu.
- `docsite/public/`: toàn bộ ảnh, icons, fonts và assets local; có 1.379 ảnh gallery và 656 assets cho preview code. 40 ảnh native được giữ làm tài liệu đối chiếu.
- `docsite/dist/`: website đã build, JSON, CSS tokens, `/agents.md`, `/llms.txt` và `/llms-full.txt`.
- `sources/Design System.zip`: bản ZIP tokens gốc anh cung cấp; `sources/` cũng lưu ả

## Visual Tokens

- `--border: #e5e7eb` from `docsite/src/site.css`
- `--accent: #3079ff` from `docsite/src/site.css`
- `--background: #fff` from `docsite/src/site.css`
- `--border: #262626` from `docsite/src/site.css`
- `--accent: #3079ff` from `docsite/src/site.css`
- `--background: #0a0a0a` from `docsite/src/site.css`
- `--ds-border: #ededed` from `docsite/src/site.css`

## Component Signals

- No common Button/Input/Card/Nav/Sidebar component files were detected.

## Assets

- No logo/icon assets were copied for this import.

## Agent Guidance

- Use `tokens.css` as the first source of truth for color, radius, spacing, and type.
- Treat `components.html` as a compact fixture for proportions and state styling.
- When a token is a direct extraction from the source project, preserve its semantic role before inventing new values.
