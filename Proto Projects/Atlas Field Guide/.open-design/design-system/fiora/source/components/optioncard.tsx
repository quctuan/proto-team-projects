// Source: src/components/common/OptionCard.tsx
/** Card chọn dạng ảnh (Figma _Option card) — ảnh + label; selected → viền xanh
 *  + badge tick checkbox. Dùng chung mọi nơi chọn option dạng ảnh. */
export function OptionCard({
  image,
  label,
  selected,
  onClick,
}: {
  image: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type='button'
      aria-pressed={selected}
      onClick={onClick}
      className='flex shrink-0 cursor-pointer flex-col items-center gap-3'
    >
      <span
        className={`relative block overflow-hidden rounded-xl border-2 ${
          selected ? 'border-(--content-info-default)' : 'border-transparent'
        }`}
        style={{ width: 148, height: 93 }}
      >
        <img src={image} alt='' className='h-full w-full object-cover' />
        {selected && (
          <img
            src='/images/checkbox-tick.svg'
            alt=''
            className='absolute bottom-2.5 left-2.5 size-6'
          />
        )}
      </span>
      <span
        className={`t12-semibold ${
          selected ? 'text-(--content-info-default)' : 'text-(--content-neutral-strong)'
        }`}
      >
        {label}
      </span>
    </button>
  );
}
