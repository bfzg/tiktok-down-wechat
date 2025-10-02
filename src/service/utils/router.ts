import Taro from '@tarojs/taro';

export type RouterParams = Record<string, any>;

function serializeParams(params?: RouterParams) {
  if (!params) return '';
  const query = Object.entries(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');
  return query ? `?${query}` : '';
}

export const Router = {
  // 普通跳转（保留当前页）
  push: (url: string, params?: RouterParams) => {
    Taro.navigateTo({
      url: `${url}${serializeParams(params)}`,
    });
  },

  // 替换当前页
  replace: (url: string, params?: RouterParams) => {
    Taro.redirectTo({
      url: `${url}${serializeParams(params)}`,
    });
  },

  // 切换 Tab 页面
  switchTab: (url: string) => {
    Taro.switchTab({ url });
  },

  // 关闭所有页面，重新打开一个
  reLaunch: (url: string, params?: RouterParams) => {
    Taro.reLaunch({
      url: `${url}${serializeParams(params)}`,
    });
  },

  // 返回上一级
  back: (delta = 1) => {
    Taro.navigateBack({ delta });
  },

  // 获取路由参数
  getParams: <T extends RouterParams = RouterParams>(): T => {
    const pages = Taro.getCurrentPages();
    const current = pages[pages.length - 1];
    return (current?.options || {}) as T;
  },
};
