import { Text, View } from '@tarojs/components';
import { FC, ReactNode, useEffect, useState } from 'react';

interface ActionSheetAction {
  name: ReactNode;
  value: string;
}

interface CActionSheetProps {
  open: boolean;
  onClose: () => void;
  onSelect: (action: ActionSheetAction) => void;
  actions: ActionSheetAction[];
  title?: string;
  description?: string;
}

const CActionSheet: FC<CActionSheetProps> = ({
  open,
  onClose,
  onSelect,
  actions,
  title,
  description,
}) => {
  const [visible, setVisible] = useState(open); // 控制组件是否挂载
  const [animate, setAnimate] = useState(false); // 控制动画状态

  // 监听 open
  useEffect(() => {
    if (open) {
      setVisible(true); // 先挂载
      // 下一次事件循环再触发动画
      setTimeout(() => setAnimate(true), 10);
    } else {
      setAnimate(false); // 关闭动画
      // 动画完成后卸载
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  if (!visible) return null;

  return (
    <>
      {/* 遮罩 */}
      <View
        className={`fixed inset-0 bg-black bg-opacity-40 transition-opacity duration-300 ${
          animate ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* 底部面板 */}
      <View
        className={`fixed bottom-0 left-0 w-full bg-white rounded-t-2xl px-6 pt-4 pb-[200px] shadow-xl transition-transform duration-300 ${
          animate ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {title && (
          <View className="flex justify-center">
            <Text className="text-lg font-bold mb-1">{title}</Text>
          </View>
        )}
        {description && (
          <View className="flex justify-center">
            <Text className="text-sm text-gray-500 mb-4">{description}</Text>
          </View>
        )}

        {actions.map((item) => (
          <View
            key={item.value}
            className="py-3 flex justify-center items-center rounded-md hover:bg-gray-100 active:bg-gray-100"
            onClick={() => onSelect(item)}
          >
            {item.name}
          </View>
        ))}
      </View>
    </>
  );
};

export default CActionSheet;
