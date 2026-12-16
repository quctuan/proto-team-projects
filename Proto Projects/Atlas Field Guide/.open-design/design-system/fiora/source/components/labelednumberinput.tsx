// Source: src/components/common/LabeledNumberInput.tsx
import type React from 'react';
import { isValidElement, useEffect, useState } from 'react';
import Tooltip from '@/components/system/Tooltip/Tooltip';

type IconProp = React.FC<React.SVGProps<SVGSVGElement>> | React.ReactNode;

interface LabeledNumberInputProps {
  label?: string;
  icon?: IconProp;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  value: number | null;
  onChange: (value: number) => void;
  onDisplayChange?: (value: string) => void;
  onClear?: () => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  isMixed?: boolean;
  placeholder?: string;
  displayValue?: string;
  allowEmpty?: boolean;
  integerOnly?: boolean;
  allowNegative?: boolean;
  commitOnBlur?: boolean;
  defaultValue?: number;
  errorWhenEmpty?: boolean;
  revertWhenEmpty?: boolean;
  tooltip?: string;
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  'aria-label'?: string;
}

export const LabeledNumberInput: React.FC<LabeledNumberInputProps> = ({
  label,
  icon: Icon,
  prefix,
  suffix,
  value,
  onChange,
  onDisplayChange,
  onClear,
  min,
  max,
  step = 1,
  disabled = false,
  className = '',
  isMixed = false,
  placeholder,
  displayValue,
  allowEmpty = false,
  integerOnly = false,
  allowNegative = false,
  commitOnBlur = false,
  defaultValue,
  errorWhenEmpty = false,
  revertWhenEmpty = false,
  tooltip,
  onFocus,
  onBlur,
  onKeyDown,
  'aria-label': ariaLabel,
}) => {
  const formatValue = (next: number | null): string =>
    next == null ? '' : String(integerOnly ? Math.round(next) : next);

  // Local string state allows the input to be empty while typing
  const [display, setDisplay] = useState(displayValue ?? formatValue(value));

  // Sync display when the external value changes (e.g. from canvas transforms)
  // biome-ignore lint/correctness/useExhaustiveDependencies: formatValue only depends on integerOnly
  useEffect(() => {
    setDisplay(displayValue ?? formatValue(value));
  }, [displayValue, value, integerOnly]);

  const isEmpty = display.trim() === '';

  const commitDisplay = (next: string) => {
    setDisplay(next);
    onDisplayChange?.(next);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = integerOnly ? sanitizeInteger(e.target.value, allowNegative) : e.target.value;
    commitDisplay(raw);

    if (commitOnBlur) return;

    const parsed = parseFloat(raw);
    if (!Number.isNaN(parsed) && (min === undefined || parsed >= min)) {
      onChange(clamp(parsed, undefined, max));
    }
    // If empty, invalid, or below min, display stays as-is; value commits on blur
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const parsed = parseFloat(display);
    if (Number.isNaN(parsed) || display.trim() === '') {
      if (isMixed && display.trim() === '') {
        commitDisplay(displayValue ?? '');
        onBlur?.(e);
        return;
      }
      if (allowEmpty && display.trim() === '') {
        commitDisplay('');
        onClear?.();
        onBlur?.(e);
        return;
      }
      if (revertWhenEmpty) {
        commitDisplay(formatValue(value));
        onBlur?.(e);
        return;
      }
      // Default to defaultValue, then min, then 1 when empty
      const fallback = defaultValue ?? min ?? 1;
      onChange(fallback);
      commitDisplay(String(fallback));
    } else {
      const clamped = clamp(parsed, min, max);
      onChange(clamped);
      commitDisplay(String(clamped));
    }
    onBlur?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (commitOnBlur && e.key === 'Enter') {
      e.currentTarget.blur();
      return;
    }
    if (integerOnly && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      const base =
        display.trim() === '' || Number.isNaN(Number(display)) ? (value ?? 0) : Number(display);
      const delta = (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : 1) * step;
      const next = clamp(base + delta, min, max);
      commitDisplay(String(next));
      onChange(next);
      return;
    }
    onKeyDown?.(e);
  };

  const fieldStateClass =
    errorWhenEmpty && isEmpty
      ? 'border-(--content-danger-default) focus-within:shadow-[0_0_0_2px_color-mix(in_srgb,var(--content-danger-default)_20%,transparent)]' // design-allow-arbitrary: legacy focus-ring shadow
      : 'border-(--border-neutral-light) [&:hover:not(:focus-within)]:border-(--border-primary-light-hover) focus-within:border-(--border-primary-light-selected) focus-within:shadow-[0_0_0_2px_color-mix(in_srgb,var(--border-primary-light-selected)_20%,transparent)]'; // design-allow-arbitrary: legacy focus-ring shadow

  const field = (
    <div
      className={`flex items-center gap-1 flex-1 border rounded-xl px-1.75 py-2.25 transition-[border-color,box-shadow] duration-200 ${fieldStateClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {prefix != null ? (
        <span className='shrink-0 whitespace-nowrap text-xs text-(--content-neutral-strong)'>
          {prefix}
        </span>
      ) : (
        renderIcon(Icon, label)
      )}
      <input
        type={integerOnly ? 'text' : 'number'}
        inputMode={integerOnly ? 'numeric' : undefined}
        aria-label={ariaLabel}
        value={display}
        onChange={handleChange}
        onFocus={onFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
        className='w-full text-xs font-normal text-(--content-neutral-strong) bg-transparent focus:outline-none leading-4 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none' // design-allow-arbitrary: legacy layout/styling
      />
      {suffix != null && (
        <span className='shrink-0 whitespace-nowrap text-xs text-(--content-neutral-strong)'>
          {suffix}
        </span>
      )}
    </div>
  );

  if (tooltip) {
    return (
      <Tooltip content={tooltip}>
        <div className='contents'>{field}</div>
      </Tooltip>
    );
  }

  return field;
};

function renderIcon(Icon: IconProp | undefined, label?: string): React.ReactNode {
  if (Icon) {
    if (isValidElement(Icon)) {
      return (
        <span className='shrink-0 text-(--content-neutral-medium)' aria-hidden='true'>
          {Icon}
        </span>
      );
    }
    if (typeof Icon === 'function') {
      const IconComponent = Icon as React.FC<React.SVGProps<SVGSVGElement>>;
      return <IconComponent className='w-4 h-4 shrink-0 text-(--content-neutral-medium)' />;
    }
  }
  if (label) {
    return (
      <span className='text-xs text-(--content-neutral-medium) font-semibold w-4 shrink-0 text-center'>
        {label}
      </span>
    );
  }
  return null;
}

function sanitizeInteger(value: string, allowNegative: boolean): string {
  const digits = value.replace(/[^0-9]/g, '');
  if (allowNegative && value.trim().startsWith('-')) {
    return `-${digits}`;
  }
  return digits;
}

function clamp(val: number, min?: number, max?: number): number {
  if (min !== undefined && val < min) return min;
  if (max !== undefined && val > max) return max;
  return val;
}
