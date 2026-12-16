# My VNPT — agent brief

Design system id: `my-vnpt`. Read this file first, then `tokens.source.css` for the full verbatim token set.

## Rules

- Copy the `:root` variables from `tokens.css` and `tokens.source.css` into the page stylesheet, then reference them with `var(--…)` everywhere. Do not hard-code brand colors, spacing, radius, or font sizes outside `:root`.
- Use only token names defined in `tokens.css` / `tokens.source.css`; when a schema token is marked fallback, prefer the closest source token instead.
- MANDATORY: Read `COMPONENTS.md` and the matching `source/components/<slug>.tsx` spec files before writing ANY UI component. Replicate the exact component structure, variants, dimensions, spacing, border-radius, typography, and `var(--…)` tokens — NEVER invent generic UI or fall back to shadcn/Tailwind defaults.
- For brand imagery use only the copied assets listed under "Copied into this package". Paths in `assets.manifest.json` that are not copied exist only in the source repository — do not reference them as local files or invent URLs.
- Font families named in tokens are only guaranteed to render if the font file is listed under "Copied fonts"; otherwise the stack falls back to the next family.

## Schema tokens (resolved)

- `--bg: #F5F8FF`
- `--surface: #ffffff` (fallback — prefer a tokens.source.css value)
- `--surface-warm: var(--surface)`
- `--fg: #34404B`
- `--fg-2: var(--fg)`
- `--muted: #C2C6C9`
- `--meta: #9AA0A5`
- `--border: #E0E0E0`
- `--border-soft: var(--border)`
- `--accent: #3079FF`
- `--accent-on: #ffffff` (fallback — prefer a tokens.source.css value)
- `--accent-hover: color-mix(in oklab, var(--accent), black 8%)` (fallback — prefer a tokens.source.css value)
- `--accent-active: color-mix(in oklab, var(--accent), black 14%)` (fallback — prefer a tokens.source.css value)
- `--success: #33CC80`
- `--warn: #FFBE40`
- `--danger: #FF5040`
- `--font-display: SF Pro Display`
- `--font-body: Inter Tight`
- `--font-mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace` (fallback — prefer a tokens.source.css value)
- `--text-xs: 12px`
- `--text-sm: 14px`
- `--text-base: 16px`
- `--text-lg: 18px`
- `--text-xl: 20px`
- `--text-2xl: 24px`
- `--text-3xl: 28px`
- `--text-4xl: 32px`
- `--leading-body: 24`
- `--leading-tight: 20`
- `--tracking-display: 0` (fallback — prefer a tokens.source.css value)
- `--space-1: 4px`
- `--space-2: 8px`
- `--space-3: 12px`
- `--space-4: 16px`
- `--space-5: 20px`
- `--space-6: 24px`
- `--space-8: 32px`
- `--space-12: 48px` (fallback — prefer a tokens.source.css value)
- `--section-y-desktop: 96px`
- `--section-y-tablet: 68px` (fallback — prefer a tokens.source.css value)
- `--section-y-phone: 48px`
- `--radius-sm: 4px`
- `--radius-md: 10px`
- `--radius-lg: 16px`
- `--radius-pill: 999px`
- `--elev-flat: none` (fallback — prefer a tokens.source.css value)
- `--elev-ring: 0 0 0 1px var(--border)` (fallback — prefer a tokens.source.css value)
- `--elev-raised: 0 2px 8px color-mix(in oklab, var(--fg), transparent 92%)` (fallback — prefer a tokens.source.css value)
- `--focus-ring: 0 0 0 3px color-mix(in oklab, var(--accent), transparent 70%)` (fallback — prefer a tokens.source.css value)
- `--motion-fast: 150ms` (fallback — prefer a tokens.source.css value)
- `--motion-base: 200ms` (fallback — prefer a tokens.source.css value)
- `--ease-standard: cubic-bezier(0.2, 0, 0, 1)` (fallback — prefer a tokens.source.css value)
- `--container-max: 1120px` (fallback — prefer a tokens.source.css value)
- `--container-gutter-desktop: 32px` (fallback — prefer a tokens.source.css value)
- `--container-gutter-tablet: 24px` (fallback — prefer a tokens.source.css value)
- `--container-gutter-phone: 16px` (fallback — prefer a tokens.source.css value)

## Source tokens

- 420 source tokens extracted into `tokens.source.css` (verbatim names/values from the source system).
- `--content-neutral-strong: #34404B`
- `--content-neutral-medium: #717981`
- `--content-neutral-light: #9AA0A5`
- `--content-neutral-white: #FFFFFF`
- `--content-neutral-disabled: #9AA0A5`
- `--content-neutral-placeholder: #C2C6C9`
- `--content-brand-default: #3079FF`
- `--content-brand-high-contrast: #183D80`
- `--content-danger-default: #FF5040`
- `--content-danger-high-contrast: #80180F`
- `--content-warning-default: #FFBE40`
- `--content-warning-high-contrast: #936811`
- `--content-success-default: #33CC80`
- `--content-success-high-contrast: #0F7A45`
- `--content-support-blue-purple-default: #759AFF`
- `--content-support-blue-purple-strong: #161D50`
- `--content-support-blue-purple-medium: #263489`
- `--content-support-blue-purple-light: #2A3CD8`
- `--content-support-purple-default: #9673FF`
- `--content-support-purple-strong: #2A0077`
- `--content-support-purple-medium: #4603AF`
- `--content-support-purple-light: #5401D6`
- `--content-support-pink-neon-default: #FE74F4`
- `--content-support-pink-neon-strong: #510145`

## Typography & fonts

- `--font-display: SF Pro Display`
- `--font-body: Inter Tight`
- `--font-mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace`
- Copied font files: `fonts/geist-mono.woff2`, `fonts/geist-sans.woff2`, `fonts/sf-pro-display-bold.otf`

## Components

- Buttons: `source/components/buttons.tsx` (3 variants — exports: ButtonsButtonGlass, ButtonsButtonWithoutGlass, ButtonsButtonSemantic)
- Buttons Button: `source/components/buttons-button.tsx` (1 variant — exports: ButtonsButton)
- Inputs: `source/components/inputs.tsx` (5 variants — exports: InputsTextArea, InputsInputType, InputsSearchInput)
- Top Navigation: `source/components/top-navigation.tsx` (1 variant — exports: TopNavigationBar)
- Navigation Option: `source/components/navigation-option.tsx` (1 variant — exports: NavigationOption)
- Menu Bar: `source/components/menu-bar.tsx` (5 variants — exports: Tab, QuickActions, MenuBarWithoutGlass)
- Tabs: `source/components/tabs.tsx` (5 variants — exports: SegmentedControlElement, TabStates, PillTabs)
- Cell item: `source/components/cell-item.tsx` (1 variant — exports: CellItem)
- Bottomsheet: `source/components/bottomsheet.tsx` (2 variants — exports: TitleDescription, KeyboardNumbers, Keyboard)
- Popup: `source/components/popup.tsx` (1 variant — exports: Image)
- Badge: `source/components/badge.tsx` (74 variants — exports: Badge)
- Alert: `source/components/alert.tsx` (1 variant — exports: Alert)
- Banner: `source/components/banner.tsx` (16 variants — exports: BannerOnboardGoiCc, BannerSlider)
- Snackbar: `source/components/snackbar.tsx` (1 variant — exports: Snackbar)
- Snack Message: `source/components/snack-message.tsx` (1 variant — exports: SnackMessage)
- Toggle: `source/components/toggle.tsx` (5 variants — exports: Toggle)
- Switch Languages: `source/components/switch-languages.tsx` (2 variants — exports: SwitchLanguage02, SwitchLanguages01)
- Checkbox & Radio Option: `source/components/checkbox-radio-option.tsx` (4 variants — exports: Radio, CheckBox, RadioOption)
- Filter: `source/components/filter.tsx` (1 variant — exports: Filter)
- Avatar: `source/components/avatar.tsx` (1 variant — exports: Avatar)
- Divider: `source/components/divider.tsx` (1 variant — exports: Divider)
- Section Header: `source/components/section-header.tsx` (1 variant — exports: SectionHeader)
- Progress Bar: `source/components/progress-bar.tsx` (2 variants — exports: ProgressBarCircle, ProgressBarLine)
- Steps: `source/components/steps.tsx` (4 variants — exports: StepProgressBase, StepBase, StepperStepProgress)
- OTP: `source/components/otp.tsx` (2 variants — exports: OtpField, OtpInput)
- Empty State: `source/components/empty-state.tsx` (1 variant — exports: EmptyState)
- Skeleton Loading: `source/components/skeleton-loading.tsx` (1 variant — exports: SkeletonLoading)
- Tooltip: `source/components/tooltip.tsx` (1 variant — exports: Tooltips)
- Nudge: `source/components/nudge.tsx` (1 variant — exports: IllustrationMeaning, Nudge)
- Status: `source/components/status.tsx` (3 variants — exports: StatusStatusDot, StatusTagIcon, StatusStatusChip)
- Pagination: `source/components/pagination.tsx` (6 variants — exports: Dot, Slider, SliderWithoutGlass)
- Information Message: `source/components/information-message.tsx` (5 variants — exports: InfoMessage)
- Instruction: `source/components/instruction.tsx` (1 variant — exports: Instruction)
- Keyboard: `source/components/keyboard.tsx` (1 variant — exports: KeyboardNumbers, Keyboard)
- Mini App: `source/components/mini-app.tsx` (1 variant — exports: IconUtilities, Dot, Time)
- Overlay: `source/components/overlay.tsx` (1 variant — exports: Overlay)
- Select Location: `source/components/select-location.tsx` (1 variant — exports: Radio, SelectLocation)
- Select subscription: `source/components/select-subscription.tsx` (2 variants — exports: SelectSubscription, SelectSubscription1, SelectSubscription2)

## Assets

- Source inventory: 3949 asset files (670 vector, 3276 image, 3 font); full list in `assets.manifest.json`.
- No brand assets were copied into this package.
- Notable source assets (not copied unless listed above): `docsite/public/brand/vnpt-app-icon.png` (298 KB), `sources/vnpt-app-icon.png` (298 KB)
