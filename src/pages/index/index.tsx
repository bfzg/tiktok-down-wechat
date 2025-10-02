import Header from '@/components/Heard';
import { callSnapanyAPI } from '@/service/http/down';
import { ApiResponse } from '@/service/types/down';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import { useState } from 'react';
import HeaderInput from './components/HeardInput';
import Resource from './components/Resource';
export default function Index() {
  useLoad(() => {
    console.log('Page loaded.');
  });

  const [loading, setLoading] = useState(false);

  const [resource, setResource] = useState<ApiResponse | null>(null);
  const onSubmit = (urls: string) => {
    console.log('Submitted URLs:', urls);
    setLoading(true);
    callSnapanyAPI(urls)
      .then((res) => {
        setResource(res);
        setLoading(false);
      })
      .catch((err) => {
        Taro.showToast({
          title: '解释失败，请尝试下载专业版',
          icon: 'none',
        });
        setLoading(false);
      });
  };

  return (
    <View className="p-4">
      <Header title="" />
      <View className="py-6">
        <HeaderInput loading={loading} onSubmit={onSubmit} />
      </View>
      {resource && <Resource data={resource} />}
      {/* 底部版权说明 */}
      <View className="w-full text-center">
        <Text className="text-sm  text-gray-500 mb-4">
          视频归平台及作者所有，本应用不存储任何视频及图片.
        </Text>
      </View>
    </View>
  );
}
