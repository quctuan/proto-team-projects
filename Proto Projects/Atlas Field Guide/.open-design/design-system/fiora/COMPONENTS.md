# Fiora — Component Specifications

Extracted 24 real component families from the source design system.

## Mandatory Component Compliance Rules

- NEVER invent generic button, input, card, nav, tab, toggle, modal, or list styles when a matching component exists below.
- Before building any UI element, check its spec below AND read its full reference file in `source/components/<slug>.tsx` for exact layout, variants, border-radius, spacing, typography, and `var(--…)` tokens.
- Preserve the exact heights, paddings, radii, borders, font sizes, and semantic color tokens from these specs.
- Do NOT substitute generic shadcn/ui or arbitrary Tailwind defaults when this design system defines the component.

## Component Inventory & Anatomy

### Button (`source/components/button.tsx` · 1 variant)
- Components: `ActionButton`
- Props: `ActionButtonProps: { icon?: React.ReactNode; text: string; onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void; variant?: 'primary' | 'secondary' | 'outline'; iconPosition?: 'left' | 'right' }`
- Geometry/Classes: `rounded-lg`

### IconButton (`source/components/iconbutton.tsx` · 1 variant)
- Geometry/Classes: `rounded-full`

### Input (`source/components/input.tsx` · 1 variant)
- Components: `CheckboxInput`
- Props: `CheckboxInputProps: { checked?: boolean; indeterminate?: boolean; onChange?: (checked: boolean) => void; onClick?: (e: React.MouseEvent) => void }`

### LabeledNumberInput (`source/components/labelednumberinput.tsx` · 1 variant)
- Props: `LabeledNumberInputProps: { label?: string; icon?: IconProp; prefix?: React.ReactNode; suffix?: React.ReactNode; value: number | null; onChange: (value: number) => void; onDisplayChange?: (value: string) => void; onClear?: () => void; min?: number; max?: number; step?: number; disabled?: boolean }`
- Tokens: `--content-danger-default`, `--border-primary-light-selected`
- Geometry/Classes: `h-4`, `rounded-xl`

### LabeledTextInput (`source/components/labeledtextinput.tsx` · 1 variant)
- Props: `LabeledTextInputProps: { value: string; onChange: (value: string) => void; placeholder?: string; disabled?: boolean; maxLength?: number; 'aria-label'?: string }`
- Tokens: `--border-primary-light-selected`
- Geometry/Classes: `rounded-xl`

### Table (`source/components/table.tsx` · 1 variant)
- Components: `EditableTitle`
- Props: `EditableTitleProps: { value?: string; onValueChange?: (value: string) => void }`

### Tabs (`source/components/tabs.tsx` · 1 variant)
- Components: `PillTabs`
- Props: `PillTabsProps: { options: PillTabOption[]; value: string; onChange: (value: string) => void }`
- Geometry/Classes: `h-8`, `rounded-lg`

### Card (`source/components/card.tsx` · 1 variant)
- Components: `CardSkeleton`

### OptionCard (`source/components/optioncard.tsx` · 1 variant)
- Components: `OptionCard`
- Geometry/Classes: `rounded-xl`

### Modal (`source/components/modal.tsx` · 1 variant)
- Components: `Root`, `Title`, `Content`, `SideMenu`, `MenuItemContent`, `MenuItemTopAction`, `ContentContainer`
- Props: `OverlayModalRootProps: { /** Controlled open state. */; isOpen: boolean; /** Close: click bên ngoài / Escape. */; onClose: () => void; children: ReactNode }`
- Props: `OverlayModalTitleProps: { /** Nút X 36×36 bên phải — truyền vào thì hiện nút, bấm gọi onClose. */; onClose?: () => void; children: ReactNode }`
- Geometry/Classes: `h-0`, `rounded-full`, `rounded-2xl`

### Divider (`source/components/divider.tsx` · 1 variant)
- Components: `Divider`
- Props: `DividerProps: { orientation?: 'horizontal' | 'vertical' }`

### Pagination (`source/components/pagination.tsx` · 1 variant)
- Components: `Pagination`
- Props: `PaginationProps: { current: number; pageSize: number; total: number; onChange?: (page: number, pageSize: number) => void; pageSizeOptions?: number[] }`
- Geometry/Classes: `h-8`, `rounded-full`, `rounded-lg`

### CanvasToolbar (`source/components/canvastoolbar.tsx` · 1 variant)
- Components: `CanvasToolbar`
- Props: `CanvasToolbarProps: { activeTool: CanvasTool; canUndo: boolean; canRedo: boolean; hideToolButtons?: boolean; onSelectTool: (tool: 'select' | 'hand' | 'note') => void; onUndo: () => void; onRedo: () => void; zoomPercent: number; onZoomChange: (level: number) => void; onZoomToFit: () => void }`
- Geometry/Classes: `h-6`, `h-4`, `rounded-xl`

### CustomScrollbar (`source/components/customscrollbar.tsx` · 1 variant)
- Components: `CustomScrollbar`
- Props: `CustomScrollbarProps: { scrollContainerRef: RefObject<HTMLDivElement | null>; trackClassName?: string; thumbClassName?: string }`
- Geometry/Classes: `h-2`, `rounded-full`

### Dropdown (`source/components/dropdown.tsx` · 1 variant)
- Components: `FilterDropdown`
- Props: `FilterDropdownProps: { label: string; options: FilterOption[]; value: string[]; onChange: (value: string[]) => void }`
- Geometry/Classes: `h-4`, `rounded-xl`, `rounded-md`, `rounded-full`

### EmptyState (`source/components/emptystate.tsx` · 1 variant)
- Components: `EmptyState`
- Props: `EmptyStateProps: { /** Illustration, drawn at 148×148 as the design specifies. */; icon: ComponentType<SVGProps<SVGSVGElement>>; label: string }`

### FullscreenLoader (`source/components/fullscreenloader.tsx` · 1 variant)
- Components: `FullscreenLoader`
- Props: `FullscreenLoaderProps: { /** Text shown under the spinner. */; label?: string }`
- Geometry/Classes: `h-9`, `rounded-full`

### GlobalImageFallback (`source/components/globalimagefallback.tsx` · 1 variant)
- Components: `GlobalImageFallback`

### InfiniteScroll (`source/components/infinitescroll.tsx` · 1 variant)
- Components: `InfiniteScroll`
- Props: `InfiniteScrollProps: { children: ReactNode; hasNextPage: boolean; isFetchingNextPage: boolean; fetchNextPage: () => void; isLoading?: boolean; loadingComponent?: ReactNode; sentinelClassName?: string; threshold?: number }`
- Geometry/Classes: `h-10`, `h-6`, `h-8`, `rounded-full`

### KeyboardShortcuts (`source/components/keyboardshortcuts.tsx` · 1 variant)
- Components: `ShortcutKey`, `ShortcutItem`, `ShortcutColumn`, `KeyboardShortcuts`
- Props: `KeyboardShortcutsProps: { onClose: () => void }`
- Geometry/Classes: `h-9`, `rounded-lg`, `rounded-full`

### LoaderIcon (`source/components/loadericon.tsx` · 1 variant)
- Components: `LoaderIcon`
- Props: `LoaderIconProps: { status?: UploadStatus }`
- Geometry/Classes: `h-4`, `rounded-full`

### Menu (`source/components/menu.tsx` · 1 variant)
- Components: `HelpMenu`
- Geometry/Classes: `h-6`, `rounded-full`

### Search (`source/components/search.tsx` · 1 variant)
- Components: `SearchBar`
- Props: `SearchBarProps: { placeholder?: string; value?: string; onChange?: (value: string) => void; onSearch?: (value: string) => void; onResultClick?: (result: SearchResult) => void; results?: SearchResult[]; isLoading?: boolean; width?: string; enableDropdown?: boolean }`
- Geometry/Classes: `h-5`, `h-10`, `rounded-xl`, `rounded-full`, `rounded-lg`

### Slider (`source/components/slider.tsx` · 1 variant)
- Props: `SliderFieldProps: { label: string; value: number; onChange: (value: number) => void; onChangeEnd?: () => void; min?: number; max?: number; unit?: string; stepper?: boolean; step?: number }`
- Geometry/Classes: `h-6`, `rounded-lg`
