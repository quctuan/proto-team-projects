// Source: src/components/common/HelpMenu.tsx
import { Book, Bug, CircleHelp, Keyboard, Lightbulb, Mail } from 'lucide-react';
import { Button as RACButton } from 'react-aria-components';
import Menu, { MenuItem, MenuTrigger } from '@/components/system/Menu/Menu';
import { toast } from '@/components/system/Toast/Toast';

const triggerClass =
  'flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-(--content-neutral-medium) transition-colors hover:bg-(--background-neutral-light)';

const HELP_ITEMS = [
  { key: 'resources', label: 'Help & Resources', icon: Book },
  { key: 'report', label: 'Report a bug', icon: Bug },
  { key: 'suggest', label: 'Suggest a feature', icon: Lightbulb },
  { key: 'contact', label: 'Contact support', icon: Mail },
  { key: 'shortcuts', label: 'Keyboard shortcuts', icon: Keyboard },
];

/** Nút help đơn giản theo Figma bottom-toolbar — menu demo, chưa có form/phím tắt thật. */
export default function HelpMenu() {
  return (
    <MenuTrigger>
      <RACButton type='button' aria-label='Help' className={triggerClass}>
        <CircleHelp size={16} />
      </RACButton>
      <Menu placement='top' offset={8}>
        {HELP_ITEMS.map(({ key, label, icon: Icon }) => (
          <MenuItem
            key={key}
            id={key}
            textValue={label}
            startContent={<Icon size={16} />}
            onAction={() => toast.success(label, 'Demo — tính năng đang được phát triển')}
          >
            {label}
          </MenuItem>
        ))}
      </Menu>
    </MenuTrigger>
  );
}
