# Fiora

> Category: Imported
> Surface: web

Imported design system extracted from `/Users/tuanvuong/.t3/projects/proto-dsgn-2/.tmp/github-design-system-imports/MakeIT-POD-fiora-fe-20261215T164347746Z`.

## Source

- Project path: `/Users/tuanvuong/.t3/projects/proto-dsgn-2/.tmp/github-design-system-imports/MakeIT-POD-fiora-fe-20261215T164347746Z`
- Design system id: `fiora`
- Detected stack: `@lottiefiles/dotlottie-react`, `@sentry/react`, `@tanstack/react-query`, `@tanstack/react-router`, `@xyflow/react`, `lucide-react`, `react`, `react-aria-components`, `react-dom`, `react-hook-form`, `@tailwindcss/vite`, `@testing-library/react`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react`, `tailwindcss`, `vite`, `vite-plugin-svgr`, `vitest`
- Tailwind signals: none detected

## Product Notes

# Fiora FE — AI Workflow Editor
Frontend cho **Fiora** — trình chỉnh sửa workflow dạng node (node-based
AI workflow) dành cho việc tạo artwork/clipart POD: người dùng kết nối
các node AI (Text, Upload/Image, Image Generator, Clipart Generator,
Compositor, Export...) thành một pipeline trên canvas, chạy và xuất kết
quả.
## Tech stack
| Layer | Công nghệ |
|---|---|
| Build | Vite 8 · TypeScript 7 |
| UI | React 19 · react-aria-components · Tailwind CSS v4 · motion |
| Router | TanStack Router (route tree viết tay — `src/router.ts`) |
| State | zustand (`modalStore`...) |
| Test | Vitest 5 · Testing Library |
| Lint/Format | Biome · lefthook |
## Quickstart

## Visual Tokens

- `--color-green-50: #e8faf0` from `src/styles/tokens.css`
- `--color-green-100: #d1f4e0` from `src/styles/tokens.css`
- `--color-green-200: #a2e9c1` from `src/styles/tokens.css`
- `--color-green-300: #74dfa2` from `src/styles/tokens.css`
- `--color-green-400: #45d483` from `src/styles/tokens.css`
- `--color-green-500: #17c964` from `src/styles/tokens.css`
- `--color-green-600: #12a150` from `src/styles/tokens.css`
- `--color-green-700: #0e793c` from `src/styles/tokens.css`
- `--color-green-800: #095028` from `src/styles/tokens.css`
- `--color-green-900: #052814` from `src/styles/tokens.css`
- `--color-cyan-50: #f0fcff` from `src/styles/tokens.css`
- `--color-cyan-100: #e6fafe` from `src/styles/tokens.css`
- `--color-cyan-200: #d7f8fe` from `src/styles/tokens.css`
- `--color-cyan-300: #c3f4fd` from `src/styles/tokens.css`
- `--color-cyan-400: #a5eefd` from `src/styles/tokens.css`
- `--color-cyan-500: #7ee7fc` from `src/styles/tokens.css`

## Component Signals

- Button: `src/components/common/ActionButton.tsx`
- CanvasToolbar: `src/components/common/CanvasToolbar.tsx`
- Card: `src/components/common/CardSkeleton.tsx`
- Input: `src/components/common/CheckboxInput.tsx`
- CustomScrollbar: `src/components/common/CustomScrollbar.tsx`
- Divider: `src/components/common/Divider.tsx`
- Table: `src/components/common/EditableTitle.tsx`
- EmptyState: `src/components/common/EmptyState.tsx`
- Dropdown: `src/components/common/FilterDropdown.tsx`
- FullscreenLoader: `src/components/common/FullscreenLoader.tsx`
- GlobalImageFallback: `src/components/common/GlobalImageFallback.tsx`
- Menu: `src/components/common/HelpMenu.tsx`
- IconButton: `src/components/common/IconButton.tsx`
- InfiniteScroll: `src/components/common/InfiniteScroll.tsx`
- KeyboardShortcuts: `src/components/common/KeyboardShortcuts.tsx`
- LabeledNumberInput: `src/components/common/LabeledNumberInput.tsx`
- LabeledTextInput: `src/components/common/LabeledTextInput.tsx`
- LoaderIcon: `src/components/common/LoaderIcon.tsx`
- OptionCard: `src/components/common/OptionCard.tsx`
- Modal: `src/components/common/OverlayModal.tsx`
- Pagination: `src/components/common/Pagination.tsx`
- Tabs: `src/components/common/PillTabs.tsx`
- Search: `src/components/common/SearchBar.tsx`
- Slider: `src/components/common/SliderField.tsx`

## Assets

- `src/assets/images/facecutout-model-icon.png`
- `src/assets/images/logo-mini.svg`
- `src/assets/images/logo.svg`
- `src/assets/images/makeit-logo-mini.svg`
- `src/assets/images/union-logo.svg`
- `public/images/change-camera-angle/camera-angle-icon.svg`
- `src/assets/images/flows/logo-fiora-mark.svg`
- `src/assets/images/flows/logo-makeit-mark.svg`
- `src/assets/images/integration/fiora-logo.svg`
- `src/assets/images/integration/makeit-logo.svg`
- `src/assets/images/integration/makeit-mark.svg`

## Agent Guidance

- Use `tokens.css` as the first source of truth for color, radius, spacing, and type.
- Use `tokens.source.css` for the source system's own full token set (verbatim names/values); reference those variables with `var(--…)` instead of hard-coding hex/px values.
- Treat `components.html` as a compact fixture for proportions and state styling.
- When a token is a direct extraction from the source project, preserve its semantic role before inventing new values.
