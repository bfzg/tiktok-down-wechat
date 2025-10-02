import { md5Encrypt } from '@/service/utils/crypto';
import Taro from '@tarojs/taro';
import { ApiResponse } from '../types/down';

export async function callSnapanyAPI(link: string): Promise<ApiResponse | null> {
  const dateNow = Date.now();
  const apiUrl = 'https://api.snapany.com/v1/extract';
  const postData = { link };

  const code = link + 'zh' + dateNow + '6HTugjCXxR';
  const headers = {
    'Content-Type': 'application/json',
    'g-footer': md5Encrypt(code),
    'g-timestamp': dateNow,
    accept: '*/*',
    'accept-language': 'zh',
    Referer: 'https://snapany.com/',
  };

  try {
    const res = await Taro.request({
      url: apiUrl,
      method: 'POST',
      header: headers,
      data: postData,
    });

    console.log('API 响应结果：', res.data);
    return res.data;
  } catch (error) {
    console.error('请求失败：', error);
    return null;
  }
}
