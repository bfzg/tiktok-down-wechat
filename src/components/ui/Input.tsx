// components/CInput.tsx
import { Input, InputProps } from '@tarojs/components';
import clsx from 'clsx';
import { forwardRef, useState } from 'react';

interface Props extends InputProps {
  className?: string;
}

const CInput = forwardRef<any, Props>(({ className, ...props }, ref) => {
  const [focused, setFocused] = useState(false);

  return (
    <Input
      ref={ref}
      {...props}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={clsx(
        'p-3 text-sm rounded-lg',
        'border border-solid border-gray-300',
        focused ? 'border-gray-900 ring-2 ring-gray-900' : '',
        className,
      )}
    />
  );
});

export default CInput;
