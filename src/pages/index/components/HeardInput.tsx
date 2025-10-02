import CButton from '@/components/ui/Button';
import CInput from '@/components/ui/Input';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';

interface IHeaderInputProps {
  loading: boolean;
  onSubmit: (urls: string) => void;
}

const HeaderInput = ({ onSubmit, loading }: IHeaderInputProps) => {
  const [inputValue, setInputValue] = useState('');

  const onOk = () => {
    const urls = extractUrl(inputValue);
    if (!urls) {
      Taro.showToast({
        title: '无法解析的分享链接，请尝试下载专业版',
        icon: 'none',
      });
      return;
    }
    onSubmit(urls);
  };
  return (
    <View className="space-y-3">
      <View className="text-center text-xl font-semibold">将视频链接粘贴到输入框下载</View>
      {/* <CInput placeholder="请输入视频链接" /> */}
      <View>
        <CInput
          placeholder="请输入视频链接"
          className="h-8"
          value={inputValue}
          onInput={(e) => setInputValue(e.detail.value)}
        />
      </View>

      <View>
        <CButton text="下载" onClick={onOk} loading={loading} />
      </View>
    </View>
  );
};

export default HeaderInput;

/**
 * 提取文本中所有 http/https 链接
 * @param text 输入的文本
 * @returns 提取到的链接数组
 */
function extractUrl(text: string): string {
  if (!text) return '';
  const regex = /(https?:\/\/[^\s\u4e00-\u9fa5]+)/;
  const match = text.match(regex);
  return match ? match[0] : '';
}
