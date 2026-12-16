# My VNPT

> Category: Imported
> Surface: web

Imported design system extracted from `/Users/tuanvuong/.t3/projects/proto-dsgn-2/.tmp/github-design-system-imports/quctuan-design-system-docsite-20261215T180639324Z`.

## Source

- Project path: `/Users/tuanvuong/.t3/projects/proto-dsgn-2/.tmp/github-design-system-imports/quctuan-design-system-docsite-20261215T180639324Z`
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

- `--border-neutral-strong: #9AA0A5` from `docsite/source/inventory.json (1. Color modes)`
- `--border-neutral-medium: #E0E0E0` from `docsite/source/inventory.json (1. Color modes)`
- `--border-neutral-light: #EDEDED` from `docsite/source/inventory.json (1. Color modes)`
- `--border-neutral-white: #FFFFFF` from `docsite/source/inventory.json (1. Color modes)`
- `--border-brand-default: #3079FF` from `docsite/source/inventory.json (1. Color modes)`
- `--border-brand-light: #ACC9FF` from `docsite/source/inventory.json (1. Color modes)`
- `--border-danger-default: #FF5040` from `docsite/source/inventory.json (1. Color modes)`
- `--border-danger-light: #FFB6AF` from `docsite/source/inventory.json (1. Color modes)`
- `--border-warning-default: #FFBE40` from `docsite/source/inventory.json (1. Color modes)`
- `--border-warning-light: #FFE4AF` from `docsite/source/inventory.json (1. Color modes)`
- `--border-success-default: #33CC80` from `docsite/source/inventory.json (1. Color modes)`
- `--border-success-light: #A8F0CC` from `docsite/source/inventory.json (1. Color modes)`

## Component Signals

- Alert (documented in the source design system)
- Avatar (documented in the source design system)
- Buttons (documented in the source design system)
- Bottomsheet (documented in the source design system)
- Badge (documented in the source design system)
- Cell item (documented in the source design system)
- Checkbox & Radio Option (documented in the source design system)
- Circular Button (documented in the source design system)
- Contextual Menu (documented in the source design system)
- Divider (documented in the source design system)
- Empty State (documented in the source design system)
- Filter (documented in the source design system)
- Inputs (documented in the source design system)
- Information Message (documented in the source design system)
- Instruction (documented in the source design system)
- Introduction (documented in the source design system)
- Menu Bar (documented in the source design system)
- Navigation Option (documented in the source design system)
- Nudge (documented in the source design system)
- Popup (documented in the source design system)
- Pagination (documented in the source design system)
- Progress Bar (documented in the source design system)
- Section Header (documented in the source design system)
- Skeleton Loading (documented in the source design system)
- Snack Message (documented in the source design system)
- Snackbar (documented in the source design system)
- Status (documented in the source design system)
- Steps (documented in the source design system)
- Switch Languages (documented in the source design system)
- Top Navigation (documented in the source design system)
- Tabs (documented in the source design system)
- Toggle (documented in the source design system)
- Tooltip (documented in the source design system)
- Overlay (documented in the source design system)
- Banner (documented in the source design system)
- Select Location (documented in the source design system)
- Keyboard (documented in the source design system)
- OTP (documented in the source design system)
- Mini App (documented in the source design system)
- Support - Native (documented in the source design system)
- Select subscription (documented in the source design system)

## Assets

- No logo/icon assets were copied for this import.

## Agent Guidance

- Use `tokens.css` as the first source of truth for color, radius, spacing, and type.
- Use `tokens.source.css` for the source system's own full token set (verbatim names/values); reference those variables with `var(--…)` instead of hard-coding hex/px values.
- Treat `components.html` as a compact fixture for proportions and state styling.
- When a token is a direct extraction from the source project, preserve its semantic role before inventing new values.
