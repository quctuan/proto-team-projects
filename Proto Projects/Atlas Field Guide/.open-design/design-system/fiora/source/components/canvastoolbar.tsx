// Source: src/components/common/CanvasToolbar.tsx
import { Hand, MousePointer, Redo2, StickyNote, Undo2, type LucideIcon } from 'lucide-react';
import type React from 'react';
import HelpMenu from '@/components/common/HelpMenu';
import SmallTooltip from '@/components/common/SmallTooltip';
import { ZoomControl } from '@/components/common/ZoomControl';

type CanvasTool = 'select' | 'hand' | 'note';

type ToolButtonConfig = {
  tool: 'select' | 'hand' | 'note';
  title: string;
  icon: LucideIcon;
};

const TOOL_BUTTONS: ToolButtonConfig[] = [
  { tool: 'select', title: 'Move', icon: MousePointer },
  { tool: 'hand', title: 'Hand', icon: Hand },
  { tool: 'note', title: 'Sticky note', icon: StickyNote },
];

const historyButtonClass =
  'flex h-6 w-6 cursor-pointer items-center justify-center rounded-xl text-(--content-neutral-medium) transition-colors hover:bg-(--background-neutral-light) disabled:cursor-not-allowed disabled:opacity-50';

const dividerClass = 'h-4 w-px shrink-0 bg-(--border-neutral-light)';

type CanvasToolbarProps = {
  activeTool: CanvasTool;
  canUndo: boolean;
  canRedo: boolean;
  className?: string;
  hideToolButtons?: boolean;
  onSelectTool: (tool: 'select' | 'hand' | 'note') => void;
  onUndo: () => void;
  onRedo: () => void;
  zoomPercent: number;
  onZoomChange: (level: number) => void;
  onZoomToFit: () => void;
};

export function CanvasToolbar({
  activeTool,
  canUndo,
  canRedo,
  className,
  hideToolButtons = false,
  onSelectTool,
  onUndo,
  onRedo,
  zoomPercent,
  onZoomChange,
  onZoomToFit,
}: CanvasToolbarProps): React.ReactElement {
  return (
    <div
      className={`flex items-center gap-2 rounded-xl border border-(--border-neutral-light) bg-(--background-common-surface) p-2 shadow-(--effect-elevation-bottom-100) ${className ?? ''}`.trim()}
    >
      {!hideToolButtons && (
        <>
          {TOOL_BUTTONS.map(({ tool, title, icon: Icon }) => (
            <div key={tool} className='group relative'>
              <button
                type='button'
                aria-label={title}
                onClick={() => onSelectTool(tool)}
                className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-xl transition-colors ${
                  activeTool === tool
                    ? 'bg-(--background-primary-subtle) text-(--content-primary-default)'
                    : 'text-(--content-neutral-medium) hover:bg-(--background-neutral-light)'
                }`}
              >
                <Icon size={16} />
              </button>
              <SmallTooltip label={title} placement='top' offset={6} />
            </div>
          ))}

          <div className={dividerClass} />
        </>
      )}

      <div className='group relative'>
        <button
          type='button'
          aria-label='Undo'
          onClick={onUndo}
          disabled={!canUndo}
          className={historyButtonClass}
        >
          <Undo2 size={16} />
        </button>
        <SmallTooltip label='Undo' placement='top' offset={6} />
      </div>
      <div className='group relative'>
        <button
          type='button'
          aria-label='Redo'
          onClick={onRedo}
          disabled={!canRedo}
          className={historyButtonClass}
        >
          <Redo2 size={16} />
        </button>
        <SmallTooltip label='Redo' placement='top' offset={6} />
      </div>

      <div className={dividerClass} />

      <ZoomControl
        zoomPercent={zoomPercent}
        onZoomChange={onZoomChange}
        onZoomToFit={onZoomToFit}
      />

      <div className={dividerClass} />

      <HelpMenu />
    </div>
  );
}
