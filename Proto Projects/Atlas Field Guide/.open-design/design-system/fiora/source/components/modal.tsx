// Source: src/components/common/OverlayModal.tsx
import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

/**
 * Khung modal OVERLAY toàn màn hình (Figma "overlay-modal") — nền
 * rgba(0,0,0,0.1) + backdrop blur(10px), căn giữa, chia theo cấu trúc popup:
 *
 *   Root (overlay + slot)
 *   └─ Title (hàng tiêu đề + nút X)
 *      └─ Content (thân: side menu + nội dung)
 *         ├─ SideMenu (cột menu tab)
 *         └─ MenuItemContent (panel nội dung)
 *            ├─ MenuItemTopAction (title + search + sort)
 *            └─ ContentContainer (vùng nội dung cuộn)
 *
 * Khác GeneralModal (dialog nhỏ có header/footer): tấm che full màn, state
 * open do caller tự control (vd mở từ nút Assets trên left panel).
 */

interface OverlayModalRootProps {
  /** Controlled open state. */
  isOpen: boolean;
  /** Close: click bên ngoài / Escape. */
  onClose: () => void;
  children: ReactNode;
}

export function Root({ isOpen, onClose, children }: OverlayModalRootProps) {
  // Escape đóng — lắng nghe window, chỉ đọc prop ổn định nên không cần deps.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-(--z-layer-dialog) overflow-auto'
      style={{ background: 'rgba(0, 0, 0, 0.1)', backdropFilter: 'blur(10px)' }}
      role='dialog'
      aria-modal='true'
      onClick={onClose}
    >
      {/* min-h-full: nội dung cao hơn viewport vẫn scroll được mà không mất phần đầu.
          w-full: tránh div trung gian shrink-to-fit theo content — panel con dùng
          w-full sẽ luôn rộng = viewport trừ padding (không đổi khi data đổi). */}
      <div className='flex min-h-full w-full items-center justify-center p-9'>
        <div className='w-full' onClick={(event) => event.stopPropagation()}>
          {children}
        </div>
      </div>
    </div>
  );
}

interface OverlayModalTitleProps {
  /** Nút X 36×36 bên phải — truyền vào thì hiện nút, bấm gọi onClose. */
  onClose?: () => void;
  className?: string;
  children: ReactNode;
}

/** Hàng tiêu đề popup (Figma 415:6526) — title T24/Semibold + nút X. */
export function Title({ onClose, className, children }: OverlayModalTitleProps) {
  return (
    <div
      className={['flex shrink-0 items-center justify-between', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
      {onClose && (
        <button
          type='button'
          aria-label='Close'
          onClick={onClose}
          className='flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-(--content-neutral-medium) transition-colors hover:bg-(--background-common-surface)'
        >
          <X size={20} aria-hidden='true' />
        </button>
      )}
    </div>
  );
}

interface OverlayModalZoneProps {
  className?: string;
  children: ReactNode;
}

/** Thân popup (Figma 415:6318) — hàng ngang: SideMenu + MenuItemContent. */
export function Content({ className, children }: OverlayModalZoneProps) {
  return (
    <div className={['flex min-h-0 flex-1 gap-2', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

/** Cột menu tab phía trái (Figma 354:13814) — trắng r16, chứa các nhóm item. */
export function SideMenu({ className, children }: OverlayModalZoneProps) {
  return (
    <nav
      className={[
        'flex shrink-0 flex-col gap-1 rounded-2xl bg-(--background-common-surface) py-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </nav>
  );
}

/** Panel nội dung chính (Figma 649:25319) — trắng r16, chứa top action + content container. */
export function MenuItemContent({ className, children }: OverlayModalZoneProps) {
  return (
    <div
      className={[
        'flex min-h-0 min-w-0 flex-1 flex-col rounded-2xl bg-(--background-common-surface)',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

/** Hàng action phía trên panel (Figma 4731:140194) — title + search + sort. */
export function MenuItemTopAction({ className, children }: OverlayModalZoneProps) {
  return (
    <div className={['flex shrink-0 items-center gap-3 p-5', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

/** Vùng nội dung chính — cuộn dọc khi nhiều item (Figma 649:25335). */
export function ContentContainer({ className, children }: OverlayModalZoneProps) {
  return (
    <div className={['min-h-0 flex-1 overflow-y-auto', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

// Re-exports — dùng dạng compound như <Dialog.Root> (AGENTS: UI kit default export).
const OverlayModal = {
  Root,
  Title,
  Content,
  SideMenu,
  MenuItemContent,
  MenuItemTopAction,
  ContentContainer,
};

export default OverlayModal;
