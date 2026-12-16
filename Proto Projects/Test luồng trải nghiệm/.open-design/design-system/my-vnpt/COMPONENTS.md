# My VNPT — Component Specifications

Extracted 38 real component families from the source design system.

## Mandatory Component Compliance Rules

- NEVER invent generic button, input, card, nav, tab, toggle, modal, or list styles when a matching component exists below.
- Before building any UI element, check its spec below AND read its full reference file in `source/components/<slug>.tsx` for exact layout, variants, border-radius, spacing, typography, and `var(--…)` tokens.
- Preserve the exact heights, paddings, radii, borders, font sizes, and semantic color tokens from these specs.
- Do NOT substitute generic shadcn/ui or arbitrary Tailwind defaults when this design system defines the component.

## Component Inventory & Anatomy

### Buttons (`source/components/buttons.tsx` · 3 variants)
- Components: `ButtonsButtonGlass`, `ButtonsButtonWithoutGlass`, `ButtonsButtonSemantic`
- Props: `ButtonsButtonGlassProps: { iconOnly?: boolean; iconSwap?: React.ReactNode | null; label?: string; leadingIcon?: React.ReactNode | null; showLabel?: boolean; showLeadingIcon?: boolean; showTrailingIcon?: boolean; size?: "Large" | "Medium" | "Small"; trailingIcon?: React.ReactNode | null; type?: "Default" | "High contrast" }`
- Props: `ButtonsButtonWithoutGlassProps: { iconOnly?: boolean; iconSwap?: React.ReactNode | null; label?: string; leadingIcon?: React.ReactNode | null; showLabel?: boolean; showLeadingIcon?: boolean; showTrailingIcon?: boolean; size?: "Large" | "Medium" | "Small"; trailingIcon?: React.ReactNode | null; type?: "Default" | "High contrast" }`
- Tokens: `--spacing-4x (4px)`, `--transparent-white-white-10 (rgba(255,255,255,0.1)`, `--spacing-8x (8px)`, `--transparent-white-white-60 (rgba(255,255,255,0.6)`, `--spacing-16x (16px)`, `--spacing-6x (6px)`, `--16x (16px)`, `--24x (24px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--font-line-height-md (24px)`, `--content-neutral-strong (#34404b)`, `--font-size-md (16px)`, `--content-neutral-white (white)`

### Buttons Button (`source/components/buttons-button.tsx` · 1 variant)
- Components: `ButtonsButton`
- Props: `ButtonsButtonProps: { active?: boolean; hierarchy?: "Primary" | "Secondary" | "Tertiary" | "Text"; iconOnly?: boolean; iconSwap?: React.ReactNode | null; label?: string; leadingIcon?: React.ReactNode | null; showLabel?: boolean; showLeadingIcon?: boolean; showTrailingIcon?: boolean; size?: "Large" | "Medium" | "Small"; trailingIcon?: React.ReactNode | null }`
- Tokens: `--bg-neutral-disabled (#e0e0e0)`, `--spacing-inline-4x (4px)`, `--spacing-24x (24px)`, `--spacing-12x (12px)`, `--radius-rounded-pill (999px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--font-line-height-md (24px)`, `--content-neutral-disabled (#9aa0a5)`, `--font-size-md (16px)`, `--bg-brand-medium (#eaf1ff)`, `--content-brand-default (#3079ff)`, `--base-white (white)`, `--light-gray-1 (#f4f4f4)`

### Inputs (`source/components/inputs.tsx` · 5 variants)
- Components: `InputsTextArea`, `InputsInputType`, `InputsSearchInput`, `TypeCursor`, `InputsBigInput`
- Props: `InputsTextAreaProps: { state?: "Default" | "Typing" | "Filled" }`
- Props: `InputsInputTypeProps: { type?: "Typing" | "Place holder" | "Filled" | "Password" | "Typing password" | "Active" }`
- Tokens: `--spacing-stack-4x (4px)`, `--font-family-ios ("SF_Pro_Display:Medium")`, `--font-weight-medium (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`, `--bg-neutral-white (white)`, `--border-neutral-medium (#e0e0e0)`, `--radius-12x (12px)`, `--font-family-ios ("SF_Pro_Display:Regular")`, `--font-weight-regular (normal)`, `--content-neutral-light (#9aa0a5)`, `--font-line-height-md (24px)`, `--font-size-md (16px)`

### Top Navigation (`source/components/top-navigation.tsx` · 1 variant)
- Components: `TopNavigationBar`
- Props: `TopNavigationBarProps: { additionalButton?: boolean; leftButton?: boolean; mode?: "Native" | "Native - Button" | "Mini App"; pageName?: boolean; rightButton?: boolean }`
- Tokens: `--spacing-12x (12px)`, `--spacing-inset-16x (16px)`, `--transparent-white-white-60 (rgba(255,255,255,0.6)`, `--spacing-4x (4px)`, `--spacing-6x (6px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--content-neutral-strong (#34404b)`, `--font-size-lg (18px)`, `--font-line-height-lg (26px)`, `--spacing-8x (8px)`, `--radius-pill-circle (64px)`, `--font-line-height-sm (20px)`, `--font-size-sm (14px)`
- Geometry/Classes: `h-0`

### Navigation Option (`source/components/navigation-option.tsx` · 1 variant)
- Components: `NavigationOption`
- Props: `NavigationOptionProps: { description?: boolean; description2?: string; label?: string; leftIcon?: boolean; leftIcon1?: boolean; leftIcon2?: React.ReactNode | null; rightIcon?: boolean; rightIcon1?: boolean; rightIcon2?: React.ReactNode | null; showTag?: boolean; type?: "01" | "02" }`
- Tokens: `--spacing-inset-none (0px)`, `--spacing-inset-12x (12px)`, `--spacing-inline-16x (16px)`, `--spacing-stack-4x (4px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--font-line-height-md (24px)`, `--content-neutral-strong (#34404b)`, `--font-size-md (16px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`

### Menu Bar (`source/components/menu-bar.tsx` · 5 variants)
- Components: `Tab`, `QuickActions`, `MenuBarWithoutGlass`, `MenuStack`, `MenuBar`
- Props: `TabProps: { selected?: boolean }`
- Props: `QuickActionsProps: { state?: "03" | "01" | "02" | "04" }`
- Tokens: `--spacing-4x (4px)`, `--spacing-8x (8px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--12x (12px)`, `--content-neutral-strong (#34404b)`, `--font-size-xxs (10px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--content-neutral-white (white)`, `--transparent-white-white-40 (rgba(255,255,255,0.4)`, `--radius-pill-circle (64px)`, `--radius-full (999px)`, `--spacing-2x (1.667px)`

### Tabs (`source/components/tabs.tsx` · 5 variants)
- Components: `SegmentedControlElement`, `TabStates`, `PillTabs`, `SegmentedControl`
- Props: `SegmentedControlElementProps: { label?: string; showIcon?: boolean; showNoti?: boolean; showTag?: boolean; type?: "Active" | "Default" }`
- Props: `TabStatesProps: { icon?: boolean; selected?: boolean; showLeft?: boolean; showRight?: boolean }`
- Tokens: `--spacing-6x (6px)`, `--spacing-12x (12px)`, `--spacing-8x (8px)`, `--radius-12x (12px)`, `--transparent-white-white-60 (rgba(255,255,255,0.6)`, `--radius-full (999px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--font-line-height-md (24px)`, `--content-neutral-strong (#34404b)`, `--font-size-md (16px)`, `--bg-brand-medium (#eaf1ff)`, `--border-brand-light (#acc9ff)`, `--spacing-md (8px)`

### Cell item (`source/components/cell-item.tsx` · 1 variant)
- Components: `CellItem`
- Props: `CellItemProps: { content?: string; icon?: React.ReactNode | null; infoContent?: string; rightIcon?: boolean; type?: "01" | "02" }`
- Tokens: `--spacing-inset-none (0px)`, `--spacing-inset-8x (8px)`, `--spacing-4x (4px)`, `--spacing-inline-24x (24px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--content-neutral-strong (#34404b)`

### Bottomsheet (`source/components/bottomsheet.tsx` · 2 variants)
- Components: `TitleDescription`, `KeyboardNumbers`, `Keyboard`, `HomeIndicator`, `BottomSheet`
- Props: `TitleDescriptionProps: { descContent?: string; description?: boolean; title?: string; type?: "Dark" | "Light" }`
- Props: `KeyboardProps: { showConfirm?: boolean; type?: "Nmbpad" }`
- Tokens: `--spacing-stack-8x (8px)`, `--content-neutral-white (white)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--content-neutral-strong (#34404b)`, `--font-size-2xl (24px)`, `--font-line-height-2xl (32px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`, `--font-line-height-sm (20px)`, `--labels-primary (black)`, `--miscellaneous-keyboards-glyphs-primary (#595959)`

### Popup (`source/components/popup.tsx` · 1 variant)
- Components: `Image`
- Props: `ImageProps: { ratio?: "3:4" | "4:3" | "1:1" | "2:1" }`
- Tokens: `--radius-20x (20px)`

### Badge (`source/components/badge.tsx` · 74 variants)
- Components: `Badge`
- Props: `BadgeProps: { color?: "Gray"; icon?: "False"; size?: "md"; type?: "Pill" }`
- Props: `BadgeProps: { color?: "Brand"; icon?: "False"; size?: "md"; type?: "Pill" }`
- Tokens: `--bg-neutral-light (#f4f4f4)`, `--border-neutral-medium (#e0e0e0)`, `--spacing-xxs (2px)`, `--radius-rounded-circle (1000px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-strong (#34404b)`, `--font-size-sm (14px)`, `--bg-brand-medium (#eaf1ff)`, `--border-brand-light (#acc9ff)`, `--content-brand-high-contrast (#183d80)`, `--spacing-md (8px)`, `--radius-6x (6px)`

### Alert (`source/components/alert.tsx` · 1 variant)
- Components: `Alert`
- Props: `AlertProps: { content?: string; label?: string; showButtons?: boolean; type?: "Neutral" | "Positive" | "Warning" | "Destructive" | "Multiple" }`
- Tokens: `--spacing-12x (12px)`, `--spacing-inset-16x (16px)`, `--spacing-inset-12x (12px)`, `--radius-16x (16px)`, `--spacing-16x (16px)`, `--spacing-2x (2px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--font-line-height-md (24px)`, `--content-neutral-strong (#34404b)`, `--font-size-md (16px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--bg-brand-medium (#eaf1ff)`

### Banner (`source/components/banner.tsx` · 16 variants)
- Components: `BannerOnboardGoiCc`, `BannerSlider`
- Props: `BannerOnboardGoiCcProps: { type?: "Gói VIP" }`
- Props: `BannerSliderProps: { category?: "Formal"; logoBrand?: boolean; type?: "01" }`
- Tokens: `--radius-16x (16px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-white (white)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--font-size-md (16px)`, `--12x (12px)`, `--2x (2px)`, `--8x (8px)`, `--radius-20x (20px)`, `--light-brand-3 (rgb(172, 201, 255)`, `--light-brand-5 (rgb(71, 136, 255)`

### Snackbar (`source/components/snackbar.tsx` · 1 variant)
- Components: `Snackbar`
- Props: `SnackbarProps: { icon?: React.ReactNode | null; leftIcon?: boolean; message?: string; showButton?: boolean }`
- Tokens: `--bg-neutral-contrast (#34404b)`, `--spacing-16x (16px)`, `--radius-16x (16px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--content-neutral-white (white)`, `--font-size-sm (14px)`, `--font-line-height-sm (20px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`

### Snack Message (`source/components/snack-message.tsx` · 1 variant)
- Components: `SnackMessage`
- Props: `SnackMessageProps: { type?: "Success" | "Failed" }`
- Tokens: `--spacing-12x (12px)`, `--radius-16x (16px)`, `--light-red-6 (rgb(255, 80, 64)`, `--light-red-4 (rgb(255, 145, 135)`, `--light-green-6 (rgb(51, 204, 128)`, `--light-green-4 (rgb(129, 241, 185)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--content-neutral-white (white)`, `--font-size-sm (14px)`, `--font-line-height-sm (20px)`

### Toggle (`source/components/toggle.tsx` · 5 variants)
- Components: `Toggle`
- Props: `ToggleProps: { active?: boolean; type?: "Default" }`
- Props: `ToggleProps: { type?: boolean }`
- Tokens: `--bg-neutral-medium (#ededed)`, `--bg-brand-strong (#3079ff)`, `--radius-full (999px)`

### Switch Languages (`source/components/switch-languages.tsx` · 2 variants)
- Components: `SwitchLanguage02`, `SwitchLanguages01`
- Props: `SwitchLanguage02Props: { vietnam?: boolean }`
- Props: `SwitchLanguages01Props: { vietnam?: boolean }`
- Tokens: `--spacing-12x (12px)`, `--transparent-white-white-60 (rgba(255,255,255,0.6)`, `--spacing-4x (4px)`, `--spacing-8x (8px)`, `--bg-neutral-light (#f4f4f4)`, `--border-neutral-medium (#e0e0e0)`, `--radius-full (999px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-strong (#34404b)`, `--font-size-sm (14px)`

### Checkbox & Radio Option (`source/components/checkbox-radio-option.tsx` · 4 variants)
- Components: `Radio`, `CheckBox`, `RadioOption`, `CheckboxOption`
- Props: `RadioProps: { size?: "24" | "20"; status?: "Off" | "Disable" | "Active" | "Disable off" }`
- Props: `CheckBoxProps: { indeterminate?: boolean; size?: "24" | "20"; tyoe?: "Active" | "Disable" | "_Checkbox base" | "Active_Disabled" }`
- Tokens: `--bg-neutral-disabled (#e0e0e0)`, `--border-neutral-strong (#9aa0a5)`, `--radius-rounded-circle (999px)`, `--bg-neutral-white (white)`, `--radius-6x (6px)`, `--content-brand-default (#3079ff)`, `--radius-8x (8px)`, `--bg-brand-strong (#3079ff)`, `--spacing-sm (6px)`, `--spacing-16x (16px)`, `--spacing-inset-none (0px)`, `--spacing-inset-16x (16px)`, `--spacing-4x (4px)`, `--font-family-ios ('SF_Pro_Display:Medium')`

### Filter (`source/components/filter.tsx` · 1 variant)
- Components: `Filter`
- Props: `FilterProps: { active?: boolean; counting?: boolean; label?: string; leftIcon?: React.ReactNode | null; rightIcon?: React.ReactNode | null; showLabel?: boolean; showLeftIcon?: boolean; showRightIcon?: boolean; type?: "Filter" }`
- Tokens: `--spacing-4x (4px)`, `--spacing-12x (12px)`, `--spacing-8x (8px)`, `--bg-neutral-white (white)`, `--radius-rounded-pill (999px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--content-brand-high-contrast (#183d80)`, `--font-size-sm (14px)`, `--font-line-height-sm (20px)`, `--bg-brand-strong (#3079ff)`, `--2x (2px)`, `--spacing-xxs (2px)`, `--radius-rounded-circle (1000px)`

### Avatar (`source/components/avatar.tsx` · 1 variant)
- Components: `Avatar`
- Props: `AvatarProps: { size?: "Small 32" | "Default 40" | "Default 48" | "Large 72"; type?: "Image" | "Default" }`
- Tokens: `--radius-rounded-circle (999px)`

### Divider (`source/components/divider.tsx` · 1 variant)
- Components: `Divider`
- Props: `DividerProps: { type?: "Line" | "Content divider" }`
- Tokens: `--spacing-md (8px)`, `--font-family-ios ('SF_Pro_Display:Medium')`, `--font-weight-medium (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`
- Geometry/Classes: `h-0`

### Section Header (`source/components/section-header.tsx` · 1 variant)
- Components: `SectionHeader`
- Props: `SectionHeaderProps: { haveButton?: boolean; label?: string; size?: "lg" | "md" | "sm"; text?: string; type?: "List item" | "Section" }`
- Tokens: `--spacing-inset-none (0px)`, `--spacing-inline-16x (16px)`, `--spacing-stack-8x (8px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-strong (#34404b)`, `--font-size-sm (14px)`, `--spacing-inline-4x (4px)`, `--spacing-4x (4px)`, `--spacing-2x (2px)`, `--radius-rounded-pill (999px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`

### Progress Bar (`source/components/progress-bar.tsx` · 2 variants)
- Components: `ProgressBarCircle`, `ProgressBarLine`
- Props: `ProgressBarCircleProps: { instance?: React.ReactNode | null; progress?: "0%" | "10%" | "30%" | "50%" | "80%" | "100%" }`
- Props: `ProgressBarLineProps: { progress?: "0%" | "15%" | "30%" | "50%" | "80%" | "100%" }`
- Tokens: `--radius-full (999px)`, `--bg-neutral-medium (#ededed)`, `--full (999px)`, `--light-brand-6 (rgb(48, 121, 255)`, `--light-brand-4 (rgb(131, 175, 255)`, `--light-red-6 (rgb(255, 80, 64)`, `--light-red-7 (rgb(219, 55, 40)`, `--transparent-white-white-10 (rgba(255,255,255,0.1)`

### Steps (`source/components/steps.tsx` · 4 variants)
- Components: `StepProgressBase`, `StepBase`, `StepperStepProgress`, `StepperStepHorizontal`
- Props: `StepProgressBaseProps: { status?: boolean }`
- Props: `StepBaseProps: { state?: "Incomplete" | "Current" | "Completed" }`
- Tokens: `--spacing-4x (4px)`, `--radius-full (999px)`, `--bg-brand-strong (#3079ff)`, `--bg-neutral-medium (#ededed)`, `--spacing-lg (12px)`, `--radius-full (9999px)`, `--content-neutral-white (white)`, `--foreground-neutral-white (white)`, `--foreground-fg-brand (#3079ff)`, `--bg-neutral-white (white)`, `--spacing-8x (8px)`, `--spacing-gap-xsmall (8px)`, `--spacing-6x (6px)`, `--font-family-typeface ("SF_Pro_Display:Medium")`

### OTP (`source/components/otp.tsx` · 2 variants)
- Components: `OtpField`, `OtpInput`
- Props: `OtpFieldProps: { type?: "typing" | "default" | "active" | "Error" }`
- Props: `OtpInputProps: { state?: "error" | "focus" | "typing" | "active" }`
- Tokens: `--base-white (white)`, `--radius-12x (12px)`, `--light-gray-1 (#f4f4f4)`, `--border-danger-default (#ff5040)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--font-line-height-2xl (32px)`, `--content-neutral-strong (#34404b)`, `--font-size-2xl (24px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--font-line-height-xs (16px)`, `--content-danger-default (#ff5040)`, `--font-size-xs (12px)`

### Empty State (`source/components/empty-state.tsx` · 1 variant)
- Components: `EmptyState`
- Props: `EmptyStateProps: { description?: string; label?: string; showButton?: boolean }`
- Tokens: `--spacing-20x (20px)`, `--spacing-inset-16x (16px)`, `--spacing-24x (24px)`, `--spacing-4x (4px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--content-neutral-strong (#34404b)`, `--font-size-xl (20px)`, `--font-line-height-xl (30px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--content-neutral-medium (#717981)`, `--font-size-md (16px)`, `--font-line-height-md (24px)`

### Skeleton Loading (`source/components/skeleton-loading.tsx` · 1 variant)
- Components: `SkeletonLoading`
- Props: `SkeletonLoadingProps: { size?: "32px" | "16px" | "20px" | "24px" }`
- Tokens: `--radius-6x (6px)`

### Tooltip (`source/components/tooltip.tsx` · 1 variant)
- Components: `Tooltips`
- Props: `TooltipsProps: { position?: "TopLeft" | "TopCenter" | "TopRight" | "BotCenter" | "BotRight" | "BotLeft" }`
- Tokens: `--spacing-8x (8px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--content-neutral-white (white)`, `--font-size-sm (14px)`, `--font-line-height-sm (20px)`, `--font-family-ios ("SF_Pro_Display:Regular")`

### Nudge (`source/components/nudge.tsx` · 1 variant)
- Components: `IllustrationMeaning`, `Nudge`
- Props: `IllustrationMeaningProps: { type?: "Bulk" }`
- Props: `NudgeProps: { button?: boolean; description?: string; headline?: boolean; label?: string; type?: "Guideline" | "Infor" }`
- Tokens: `--spacing-inline-12x (12px)`, `--spacing-inset-16x (16px)`, `--spacing-16x (16px)`, `--radius-20x (20px)`, `--bg-brand-medium (#eaf1ff)`, `--bg-warning-medium (#fff2d7)`, `--spacing-12x (12px)`, `--content-neutral-strong (#34404b)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`, `--font-line-height-md (24px)`, `--font-size-md (16px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`

### Status (`source/components/status.tsx` · 3 variants)
- Components: `StatusStatusDot`, `StatusTagIcon`, `StatusStatusChip`
- Props: `StatusStatusDotProps: { type?: "Active" | "Inactive" | "Error" }`
- Props: `StatusTagIconProps: { type?: "Hot" | "Mới" | "Ngày Vàng" | "Discount" }`
- Tokens: `--font-family-ios ("SF_Pro_Display:Medium")`, `--font-weight-medium (normal)`, `--font-line-height-sm (20px)`, `--font-size-sm (14px)`, `--content-danger-default (#ff5040)`, `--content-neutral-medium (#717981)`, `--content-success-default (#33cc80)`, `--spacing-6x (6px)`, `--spacing-xxs (2px)`, `--radius-4x (4px)`, `--radius-12x (12px)`, `--bg-success-strong (#33cc80)`, `--border-success-light (#a8f0cc)`, `--bg-warning-strong (#ffbe40)`

### Pagination (`source/components/pagination.tsx` · 6 variants)
- Components: `Dot`, `Slider`, `SliderWithoutGlass`, `DotVariables`
- Props: `DotProps: { state?: boolean }`
- Props: `SliderProps: { state?: "01" | "02" }`
- Tokens: `--bg-brand-strong (#3079ff)`, `--bg-neutral-disabled (#e0e0e0)`, `--bg-neutral-strong (#e0e0e0)`, `--radius-pill-circle (64px)`, `--transparent-white-white-60 (#ffffff99)`, `--transparent-white-white-40 (#ffffff66)`, `--spacing-8x (8px)`, `--spacing-4x (4px)`, `--bg-neutral-white (white)`

### Information Message (`source/components/information-message.tsx` · 5 variants)
- Components: `InfoMessage`
- Props: `InfoMessageProps: { message?: string; type?: "Info" }`
- Props: `InfoMessageProps: { message?: string; type?: "Info" | "Success" }`
- Tokens: `--bg-brand-medium (#eaf1ff)`, `--spacing-8x (8px)`, `--spacing-12x (12px)`, `--radius-16x (16px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--font-line-height-sm (20px)`, `--content-brand-high-contrast (#183d80)`, `--font-size-sm (14px)`, `--bg-success-medium (#d5fce9)`, `--content-success-high-contrast (#0f7a45)`, `--bg-danger-medium (#ffdad7)`, `--content-danger-high-contrast (#80180f)`, `--bg-warning-medium (#fff2d7)`

### Instruction (`source/components/instruction.tsx` · 1 variant)
- Components: `Instruction`
- Props: `InstructionProps: { destructiveInstruction?: string; postiveInstruction?: string; type?: "Positive" | "Negative" }`
- Tokens: `--spacing-inset-16x (16px)`, `--spacing-inset-none (0px)`, `--spacing-inset-4x (4px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--content-neutral-strong (#34404b)`, `--font-size-sm (14px)`, `--font-line-height-sm (20px)`

### Keyboard (`source/components/keyboard.tsx` · 1 variant)
- Components: `KeyboardNumbers`, `Keyboard`
- Props: `KeyboardProps: { showConfirm?: boolean; type?: "Textpad" | "Nmbpad" }`
- Tokens: `--labels-primary (black)`, `--miscellaneous-keyboards-glyphs-primary (#595959)`, `--bg-brand-strong (#3079ff)`, `--spacing-12x (12px)`, `--accents-blue (#08f)`

### Mini App (`source/components/mini-app.tsx` · 1 variant)
- Components: `IconUtilities`, `Dot`, `Time`, `IPhoneXOrNewer`, `Toggle`, `File`, `ArrowCurveUpRight`, `Camera`
- Props: `IconUtilitiesProps: { type?: "Telco Bill" }`
- Props: `DotProps: { state?: boolean }`
- Tokens: `--spacing-2x (2px)`, `--bg-brand-strong (#3079ff)`, `--bg-neutral-disabled (#e0e0e0)`, `--radius-full (999px)`, `--bg-neutral-medium (#ededed)`, `--spacing-8x (8px)`, `--bg-neutral-white (white)`, `--spacing-24x (24px)`, `--spacing-16x (16px)`, `--spacing-stack-8x (8px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`
- Geometry/Classes: `h-0`

### Overlay (`source/components/overlay.tsx` · 1 variant)
- Components: `Overlay`
- Props: `OverlayProps: { type?: "Default" | "Blur" }`

### Select Location (`source/components/select-location.tsx` · 1 variant)
- Components: `Radio`, `SelectLocation`
- Props: `RadioProps: { size?: "20"; status?: "Off" | "Active" }`
- Props: `SelectLocationProps: { step?: "01" | "02" | "03" | "04" }`
- Tokens: `--bg-neutral-white (white)`, `--border-neutral-strong (#9aa0a5)`, `--radius-rounded-circle (999px)`, `--spacing-12x (12px)`, `--spacing-16x (16px)`, `--radius-20x (20px)`, `--spacing-inline-16x (16px)`, `--spacing-inset-none (0px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--font-line-height-sm (20px)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`, `--spacing-inline-4x (4px)`

### Select subscription (`source/components/select-subscription.tsx` · 2 variants)
- Components: `SelectSubscription`, `SelectSubscription1`, `SelectSubscription2`
- Props: `SelectSubscriptionProps: { type?: "Single" }`
- Props: `SelectSubscriptionProps: { showBadge?: boolean; type?: "Single" | "Multiple" }`
- Tokens: `--bg-neutral-white (white)`, `--spacing-12x (12px)`, `--radius-16x (16px)`, `--spacing-4x (4px)`, `--font-family-ios ('SF_Pro_Display:Regular')`, `--font-weight-regular (normal)`, `--content-neutral-medium (#717981)`, `--font-size-sm (14px)`, `--font-line-height-sm (20px)`, `--spacing-8x (8px)`, `--spacing-none (0px)`, `--radius-12x (12px)`, `--font-family-ios ('SF_Pro_Display:Bold')`, `--font-weight-bold (normal)`
- Geometry/Classes: `rounded-full`
