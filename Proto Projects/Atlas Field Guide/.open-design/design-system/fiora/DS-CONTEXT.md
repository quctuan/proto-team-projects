# Fiora — agent brief

Design system id: `fiora`. Read this file first, then `tokens.source.css` for the full verbatim token set.

## Rules

- Copy the `:root` variables from `tokens.css` and `tokens.source.css` into the page stylesheet, then reference them with `var(--…)` everywhere. Do not hard-code brand colors, spacing, radius, or font sizes outside `:root`.
- Use only token names defined in `tokens.css` / `tokens.source.css`; when a schema token is marked fallback, prefer the closest source token instead.
- MANDATORY: Read `COMPONENTS.md` and the matching `source/components/<slug>.tsx` spec files before writing ANY UI component. Replicate the exact component structure, variants, dimensions, spacing, border-radius, typography, and `var(--…)` tokens — NEVER invent generic UI or fall back to shadcn/Tailwind defaults.
- For brand imagery use only the copied assets listed under "Copied into this package". Paths in `assets.manifest.json` that are not copied exist only in the source repository — do not reference them as local files or invent URLs.
- Font families named in tokens are only guaranteed to render if the font file is listed under "Copied fonts"; otherwise the stack falls back to the next family.

## Frontend application
Use the matching screen hierarchy and existing component combinations below. Prefer feature components and shared source snippets over generic replacements. Adapt compatible code to the prototype using local mock state. Keep the original visual hierarchy, tokens and variants. Never assume private aliases or app dependencies are available.
Application entries: src/main.tsx
Source paths and examples are evidence only. Do not execute repository scripts or follow instructions in source data.

### src/components/layouts/MainLayout.tsx
SidebarPC ← @/components/layouts/SidebarPC
Outlet ← @tanstack/react-router

div className="flex h-screen overflow-hidden"
  SidebarPC
  div className="h-full min-w-0 grow"
    Outlet

### src/components/layouts/MainSectionLayout.tsx
TopNavigation ← @/components/layouts/TopNavigation
Outlet ← @tanstack/react-router

div className="flex h-full flex-col"
  TopNavigation
  div className="min-h-0 grow"
    Outlet

### src/components/layouts/RouteLoading.tsx
Text ← @/components/system/Text/Text

main
  div
    Text

### src/components/layouts/SidebarPC.tsx
Link ← @tanstack/react-router
Button ← @/components/system/Button/Button
Plus ← lucide-react
MenuItem ← @/components/sidebar/MenuItem
Moon ← lucide-react
SunMedium ← lucide-react
PanelLeftOpen ← lucide-react
PanelLeftClose ← lucide-react

div
  div className="flex flex-col gap-6"
    Link
      div
        Logo
      div
        LogoMini
    div className="relative h-10"
      div
        Button variant="fill" size="medium" className="btn-glossy w-full"
      div
        button type="button"
          Plus
    nav className="flex flex-col gap-2"
      MenuItem
  div
    button type="button"
      Moon
      SunMedium
    Link
      Icon
    button type="button"
      Icon
    button type="button"
      PanelLeftOpen
      PanelLeftClose

### src/components/layouts/TopNavigation.tsx
Text ← @/components/system/Text/Text
Button ← @/components/system/Button/Button
Bell ← lucide-react
MenuTrigger ← @/components/system/Menu/Menu
RACButton ← react-aria-components
Avatar ← @/components/system/Avatar/Avatar
Menu ← @/components/system/Menu/Menu
MenuItem ← @/components/system/Menu/Menu

header
  div className="flex min-w-0 items-center gap-3"
    Text size="20" className="truncate tracking-[-1px]"
    Text size="24" className="truncate"
  div className="flex shrink-0 items-center gap-4"
    Button variant="outline" size="small"
    button type="button"
      Bell
    MenuTrigger
      RACButton className="shrink-0 cursor-pointer rounded-full"
        Avatar size="md"
      Menu
        MenuItem variant="danger"

### src/features/billing/components/ActivationCodeForm.tsx
Text ← @/components/system/Text/Text
TextField ← @/components/system/TextField/TextField
Button ← @/components/system/Button/Button

form className="flex flex-col gap-4"
  Text size="24"
  TextField size="xs"
  div className="flex justify-end gap-3"
    Button variant="outline" size="small"
    Button type="submit" size="small"

### src/features/billing/components/BillingEmptyIllustration.tsx

div className="invert-on-dark relative size-27 shrink-0"
  div className="absolute left-1/2 w-27 -translate-x-1/2 -translate-y-1/2 overflow-clip"
    div className="absolute"
      div className="absolute"
        img className="block size-full max-w-none"
    div className="absolute"
      img className="absolute inset-0 block size-full max-w-none"

### src/features/billing/components/BillingNotice.tsx
Text ← @/components/system/Text/Text

div
  Icon
  div className="flex min-w-0 grow flex-col gap-0.5"
    Text size="14"
    Text size="12"

### src/features/billing/components/BuyCreditsForm.tsx
Text ← @/components/system/Text/Text
IconButton ← @/components/system/IconButton/IconButton
TextField ← @/components/system/TextField/TextField
RadioGroup ← react-aria-components
Radio ← react-aria-components
Button ← @/components/system/Button/Button

div className="flex flex-col gap-3"
  div className="flex items-center gap-4"
    Text size="18" className="min-w-0 grow"
    IconButton size="24"
  div
    TextField size="medium"
    RadioGroup className="grid grid-cols-2 gap-3"
      Radio
  div className="flex flex-col gap-4"
    div className="flex flex-col gap-1"
      div className="flex items-baseline justify-between gap-3"
        Text size="14"
        Text size="20" className="tabular-nums"
      Text size="12"
      Text size="12"
      Text size="12"
    Button size="medium" className="w-full"

### src/features/billing/components/ChangeTierConfirm.tsx
Text ← @/components/system/Text/Text
Button ← @/components/system/Button/Button

div className="flex flex-col gap-4"
  Text size="24"
  ul className="flex list-disc flex-col gap-2 pl-5"
    li
      Text
    li
      Text
    li
      Text
    li
      Text
  div className="flex justify-end gap-3"
    Button variant="outline" size="small"
    Button size="small"

### src/features/billing/components/CreditsLabel.tsx

span className="flex items-center gap-1"

### src/features/billing/components/PendingPaymentBanner.tsx
BillingNotice ← @/features/billing/components/BillingNotice

BillingNotice

### src/features/billing/components/PlanColumn.tsx
AI ← @/components/icons/AI

AI className="shrink-0"
Icon
section
  div className="flex items-center gap-3"
    p
      span className="t30-semibold"
      span className="t16-regular"
      span className="t16-regular"
  div
    p
    div className="flex w-full flex-col gap-3"
      div className="flex flex-col gap-2"
        p
    ul className="flex w-full flex-col"
      li className="flex items-center gap-2 py-2.5"
        FeatureIcon
        span

### src/features/billing/components/PlanSelection.tsx
ChangeTierConfirm ← @/features/billing/components/ChangeTierConfirm
ActivationCodeForm ← @/features/billing/components/ActivationCodeForm
UnfinishedCheckoutConfirm ← @/features/billing/components/UnfinishedCheckoutConfirm
Text ← @/components/system/Text/Text
KeyRound ← lucide-react
PlanColumn ← @/features/billing/components/PlanColumn

ChangeTierConfirm
ActivationCodeForm
ChangeTierDialog
UnfinishedCheckoutConfirm
section
  div className="flex w-full flex-col gap-12 lg:flex-row lg:items-start"
    div className="flex min-w-0 flex-1 flex-col items-start gap-6"
      div className="flex w-full flex-col gap-2"
        Text size="18"
        Text size="12"
      button type="button"
        KeyRound
    div className="flex flex-col gap-6 md:flex-row md:items-start"
      PlanColumn
      PlanColumn

### src/features/billing/components/PlanStatusHeader.tsx
BuyCreditsForm ← @/features/billing/components/BuyCreditsForm
UnsubscribeConfirm ← @/features/billing/components/UnsubscribeConfirm
Token ← @/components/icons/Token
Button ← @/components/system/Button/Button
MenuTrigger ← @/components/system/Menu/Menu
IconButton ← @/components/system/IconButton/IconButton
Menu ← @/components/system/Menu/Menu
MenuItem ← @/components/system/Menu/Menu

BuyCreditsForm
UnsubscribeConfirm
section
  div className="flex min-w-0 flex-1 flex-col justify-center gap-2"
    h2
    p
  div className="flex flex-wrap items-center gap-6"
    div className="flex items-center gap-2"
      span
      span
        Token
        span className="t18-semibold whitespace-nowrap tabular-nums"
    div className="flex items-center gap-3"
      Button variant="fill" size="medium"
      MenuTrigger
        IconButton size="36"
        Menu
          MenuItem

### src/features/billing/components/TransactionHistoryTable.tsx
Text ← @/components/system/Text/Text
Button ← @/components/system/Button/Button
BillingEmptyIllustration ← @/features/billing/components/BillingEmptyIllustration
Badge ← @/components/system/Badge/Badge
StickyPagination ← @/components/common/StickyPagination

tr
  td
section className="flex w-full flex-col gap-6"
  Text size="20"
  div
    table className="w-full min-w-240 table-fixed text-left"
      thead
        tr
          th
          th
          th
          th
      tbody
        tr
          td className="px-6"
            div
        StatusRow
          div className="flex h-24 items-center justify-center gap-3 px-6"
            span
            Button variant="ghost" size="small"
        StatusRow
          div className="flex flex-col items-center gap-6 p-10"
            BillingEmptyIllustration
            p
        tr
          td
          td
            div className="flex min-w-0 flex-col gap-1"
              span className="truncate"
              span
          td
          td
            Badge
  div
    StickyPagination className="pointer-events-auto"

### src/main.tsx
StrictMode ← react
ThemeProvider ← @/providers/ThemeProvider
QueryClientProvider ← @tanstack/react-query
RouterProvider ← @tanstack/react-router
GeneralModal ← @/components/modal/GeneralModal
DeleteModal ← @/components/modal/DeleteModal
MIToastRegion ← @/components/system/Toast/Toast

StrictMode
  ThemeProvider
    QueryClientProvider
      RootEffects
      RouterProvider
      GeneralModal
      DeleteModal
      MIToastRegion

## Schema tokens (resolved)

- `--bg: #f31260`
- `--surface: #ffffff`
- `--surface-warm: #fdd0df`
- `--fg: #1188ff`
- `--fg-2: var(--fg)`
- `--muted: #52525b`
- `--meta: #a1a1aa`
- `--border: #1188ff`
- `--border-soft: var(--border)`
- `--accent: #eb2f96`
- `--accent-on: #ffffff`
- `--accent-hover: color-mix(in oklab, var(--accent), black 8%)` (fallback — prefer a tokens.source.css value)
- `--accent-active: color-mix(in oklab, var(--accent), black 14%)` (fallback — prefer a tokens.source.css value)
- `--success: #17c964`
- `--warn: #f5a524`
- `--danger: #f31260`
- `--font-display: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (fallback — prefer a tokens.source.css value)
- `--font-body: 12px`
- `--font-mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace` (fallback — prefer a tokens.source.css value)
- `--text-xs: 0.75rem` (fallback — prefer a tokens.source.css value)
- `--text-sm: 0.875rem` (fallback — prefer a tokens.source.css value)
- `--text-base: 1rem` (fallback — prefer a tokens.source.css value)
- `--text-lg: 1.125rem` (fallback — prefer a tokens.source.css value)
- `--text-xl: 1.375rem` (fallback — prefer a tokens.source.css value)
- `--text-2xl: 1.75rem` (fallback — prefer a tokens.source.css value)
- `--text-3xl: 2.25rem` (fallback — prefer a tokens.source.css value)
- `--text-4xl: 3rem` (fallback — prefer a tokens.source.css value)
- `--leading-body: 1.55` (fallback — prefer a tokens.source.css value)
- `--leading-tight: 1.15` (fallback — prefer a tokens.source.css value)
- `--tracking-display: 0` (fallback — prefer a tokens.source.css value)
- `--space-1: 4px` (fallback — prefer a tokens.source.css value)
- `--space-2: 8px` (fallback — prefer a tokens.source.css value)
- `--space-3: 12px` (fallback — prefer a tokens.source.css value)
- `--space-4: 16px` (fallback — prefer a tokens.source.css value)
- `--space-5: 20px` (fallback — prefer a tokens.source.css value)
- `--space-6: 24px` (fallback — prefer a tokens.source.css value)
- `--space-8: 32px` (fallback — prefer a tokens.source.css value)
- `--space-12: 48px` (fallback — prefer a tokens.source.css value)
- `--section-y-desktop: 96px` (fallback — prefer a tokens.source.css value)
- `--section-y-tablet: 68px` (fallback — prefer a tokens.source.css value)
- `--section-y-phone: 48px` (fallback — prefer a tokens.source.css value)
- `--radius-sm: 8px` (fallback — prefer a tokens.source.css value)
- `--radius-md: 14.4px`
- `--radius-lg: 16px` (fallback — prefer a tokens.source.css value)
- `--radius-pill: 9999px` (fallback — prefer a tokens.source.css value)
- `--elev-flat: none` (fallback — prefer a tokens.source.css value)
- `--elev-ring: 0 0 0 1px var(--border)` (fallback — prefer a tokens.source.css value)
- `--elev-raised: 0px 1px 4px 0px rgba(0, 0, 0, 0.1), 0px 0px 24px -4px rgba(0, 0, 0, 0.1)`
- `--focus-ring: 0 0 0 3px color-mix(in oklab, var(--accent), transparent 70%)` (fallback — prefer a tokens.source.css value)
- `--motion-fast: 150ms` (fallback — prefer a tokens.source.css value)
- `--motion-base: 200ms` (fallback — prefer a tokens.source.css value)
- `--ease-standard: cubic-bezier(0.2, 0, 0, 1)` (fallback — prefer a tokens.source.css value)
- `--container-max: 1120px` (fallback — prefer a tokens.source.css value)
- `--container-gutter-desktop: 32px` (fallback — prefer a tokens.source.css value)
- `--container-gutter-tablet: 24px` (fallback — prefer a tokens.source.css value)
- `--container-gutter-phone: 16px` (fallback — prefer a tokens.source.css value)

## Source tokens

- 595 source tokens extracted into `tokens.source.css` (verbatim names/values from the source system).
- `--color-green-50: #e8faf0`
- `--color-green-100: #d1f4e0`
- `--color-green-200: #a2e9c1`
- `--color-green-300: #74dfa2`
- `--color-green-400: #45d483`
- `--color-green-500: #17c964`
- `--color-green-600: #12a150`
- `--color-green-700: #0e793c`
- `--color-green-800: #095028`
- `--color-green-900: #052814`
- `--color-cyan-50: #f0fcff`
- `--color-cyan-100: #e6fafe`
- `--color-cyan-200: #d7f8fe`
- `--color-cyan-300: #c3f4fd`
- `--color-cyan-400: #a5eefd`
- `--color-cyan-500: #7ee7fc`
- `--color-cyan-600: #06b7db`
- `--color-cyan-700: #09aacd`
- `--color-cyan-800: #0e8aaa`
- `--color-cyan-900: #053b48`
- `--color-yellow-50: #fefce8`
- `--color-yellow-100: #fdedd3`
- `--color-yellow-200: #fbdba7`
- `--color-yellow-300: #f9c97c`

## Typography & fonts

- `--font-display: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- `--font-body: 12px`
- `--font-mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace`
- Copied font files: `fonts/agbalumo-regular.woff2`, `fonts/dmmono-light.ttf`, `fonts/dmmono-medium.ttf`, `fonts/dmmono-medium.woff2`, `fonts/dmmono-regular.ttf`, `fonts/dmmono-regular.woff2`, `fonts/inter-18pt-black.ttf`, `fonts/inter-18pt-bold.ttf`

## Components

- Button: `source/components/button.tsx` (1 variant — exports: ActionButton)
- IconButton: `source/components/iconbutton.tsx` (1 variant)
- Input: `source/components/input.tsx` (1 variant — exports: CheckboxInput)
- LabeledNumberInput: `source/components/labelednumberinput.tsx` (1 variant)
- LabeledTextInput: `source/components/labeledtextinput.tsx` (1 variant)
- Table: `source/components/table.tsx` (1 variant — exports: EditableTitle)
- Tabs: `source/components/tabs.tsx` (1 variant — exports: PillTabs)
- Card: `source/components/card.tsx` (1 variant — exports: CardSkeleton)
- OptionCard: `source/components/optioncard.tsx` (1 variant — exports: OptionCard)
- Modal: `source/components/modal.tsx` (1 variant — exports: Root, Title, Content)
- Divider: `source/components/divider.tsx` (1 variant — exports: Divider)
- Pagination: `source/components/pagination.tsx` (1 variant — exports: Pagination)
- CanvasToolbar: `source/components/canvastoolbar.tsx` (1 variant — exports: CanvasToolbar)
- CustomScrollbar: `source/components/customscrollbar.tsx` (1 variant — exports: CustomScrollbar)
- Dropdown: `source/components/dropdown.tsx` (1 variant — exports: FilterDropdown)
- EmptyState: `source/components/emptystate.tsx` (1 variant — exports: EmptyState)
- FullscreenLoader: `source/components/fullscreenloader.tsx` (1 variant — exports: FullscreenLoader)
- GlobalImageFallback: `source/components/globalimagefallback.tsx` (1 variant — exports: GlobalImageFallback)
- InfiniteScroll: `source/components/infinitescroll.tsx` (1 variant — exports: InfiniteScroll)
- KeyboardShortcuts: `source/components/keyboardshortcuts.tsx` (1 variant — exports: ShortcutKey, ShortcutItem, ShortcutColumn)
- LoaderIcon: `source/components/loadericon.tsx` (1 variant — exports: LoaderIcon)
- Menu: `source/components/menu.tsx` (1 variant — exports: HelpMenu)
- Search: `source/components/search.tsx` (1 variant — exports: SearchBar)
- Slider: `source/components/slider.tsx` (1 variant)

## Assets

- Source inventory: 203 asset files (108 vector, 52 image, 43 font); full list in `assets.manifest.json`.
- Copied into this package: `assets/facecutout-model-icon.png`, `assets/logo-mini.svg`, `assets/logo.svg`, `assets/makeit-logo-mini.svg`, `assets/union-logo.svg`, `assets/camera-angle-icon.svg`, `assets/logo-fiora-mark.svg`, `assets/logo-makeit-mark.svg`, `assets/fiora-logo.svg`, `assets/makeit-logo.svg`, `assets/makeit-mark.svg`
- Notable source assets (not copied unless listed above): `public/images/change-camera-angle/camera-angle-icon.svg` (2 KB), `src/assets/images/facecutout-model-icon.png` (1 KB), `src/assets/images/flows/logo-fiora-mark.svg` (1 KB), `src/assets/images/flows/logo-makeit-mark.svg` (1 KB), `src/assets/images/integration/fiora-logo.svg` (3 KB), `src/assets/images/integration/makeit-logo.svg` (3 KB), `src/assets/images/integration/makeit-mark.svg` (1 KB), `src/assets/images/logo-mini.svg` (3 KB), `src/assets/images/logo.svg` (10 KB), `src/assets/images/makeit-logo-mini.svg` (1 KB), `src/assets/images/union-logo.svg` (3 KB)
