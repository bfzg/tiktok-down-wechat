import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { FC, useEffect, useState } from 'react';

interface HeaderProps {
  title: string;
}

const Header: FC<HeaderProps> = ({ title }) => {
  const [statusBarHeight, setStatusBarHeight] = useState(20);

  useEffect(() => {
    const systemInfo = Taro.getSystemInfoSync();
    const top = systemInfo.statusBarHeight || 20;
    setStatusBarHeight(top); // 这里拿到微信状态栏高度
  }, []);

  return (
    <View style={{ height: statusBarHeight }} className="flex items-center justify-center">
      <Text className="text-xl font-bold">{title}</Text>
    </View>
  );
};

export default Header;
