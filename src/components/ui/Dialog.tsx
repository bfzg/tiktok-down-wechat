// components/Dialog.tsx
import { View, Text } from '@tarojs/components';
import { ReactNode } from 'react';
import classNames from 'classnames';

interface CDialogProps {
  open: boolean;
  title?: string;
  children?: ReactNode;
  actions?: { text: string; onClick: () => void; type?: 'default' | 'primary' | 'danger' }[];
  onClose?: () => void;
}

export default function CDialog({ open, title, children, actions = [], onClose }: CDialogProps) {
  if (!open) return null;

  return (
    <View
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <View
        className="bg-white rounded-xl w-11/12 max-w-md p-5"
        onClick={(e) => e.stopPropagation()} // 阻止点击穿透
      >
        {title && <Text className="text-lg font-bold mb-3 block">{title}</Text>}

        <View className="mb-5 text-gray-700 text-base">{children}</View>

        <View className="flex justify-end space-x-3">
          {actions.map((action, index) => (
            <View
              key={index}
              className={classNames(
                'px-4 py-2 rounded-lg text-center cursor-pointer',
                {
                  'bg-gray-200 text-gray-700': !action.type || action.type === 'default',
                  'bg-black text-white': action.type === 'primary',
                  'bg-red-500 text-white': action.type === 'danger',
                }
              )}
              onClick={action.onClick}
            >
              {action.text}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
