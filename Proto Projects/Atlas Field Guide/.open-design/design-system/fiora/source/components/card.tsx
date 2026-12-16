// Source: src/components/common/CardSkeleton.tsx
/**
 * Skeleton loading phủ full card khi generate ảnh — band gradient trượt từ
 * trái → phải (translateX sweep, không đổi màu). Màu dải = gradient gốc Figma
 * nhưng opacity nhẹ nên không đậm; nền trắng đặc phía dưới che khuất text.
 * Dùng trong ContentArea khi bấm nút submit; absolute inset-0 nên cha phải là
 * relative + overflow hidden. pointer-events-none để không nuốt click.
 */
export default function CardSkeleton({ label = 'Generating image' }: { label?: string }) {
  return (
    <div
      className='pointer-events-none absolute inset-0 z-(--z-layer-card) overflow-hidden bg-(--background-common-surface)'
      role='status'
      aria-label={label}
    >
      {/* Dải quét = gradient gốc Figma, opacity nhẹ để giống màu skeleton. */}
      <div
        className='animate-skeleton-sweep absolute inset-y-0 left-0 w-1/2'
        style={{
          opacity: 0.3,
          background:
            'linear-gradient(95deg, rgba(222, 222, 222, 0.5) 9.14%, #8F8F8F 49.78%, rgba(222, 222, 222, 0.5) 90.55%)',
        }}
      />
    </div>
  );
}
