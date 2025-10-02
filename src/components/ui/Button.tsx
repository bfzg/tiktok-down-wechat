// components/CButton.tsx
import { Button, ButtonProps, Text, View } from '@tarojs/components';
import clsx from 'clsx';
import { FC } from 'react';

interface CButtonProps extends ButtonProps {
  text?: string;
  loading?: boolean;
  className?: string;
}

const CButton: FC<CButtonProps> = ({
  text = '开始测试',
  loading = false,
  disabled = false,
  className,
  onClick,
  ...rest
}) => {
  return (
    <Button
      className={clsx(
        'relative flex items-center justify-center px-6 py-3 rounded-xl text-white text-base font-medium transition-colors duration-200',
        disabled || loading
          ? 'bg-gray-400 opacity-60'
          : 'bg-black hover:bg-neutral-800 active:bg-neutral-900',
        className,
      )}
      disabled={disabled || loading}
      onClick={onClick}
      {...rest}
    >
      {/* 左边 Loading 圆圈 */}
      {loading ? (
        <View className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
      ) : (
        <Text>{text}</Text>
      )}
    </Button>
  );
};

export default CButton;
