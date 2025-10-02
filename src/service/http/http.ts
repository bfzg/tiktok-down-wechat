import Taro from '@tarojs/taro';
import { GetToken } from '../store/store_local';

const BASE_URL = 'https://env-00jxu1ytdn0v.dev-hz.cloudbasefunction.cn';

/** 自己封装的 Toast */
const Toast = {
  success: (message: string) => {
    Taro.showToast({ title: message, icon: 'success', duration: 2000 });
  },
  fail: (message: string) => {
    Taro.showToast({ title: message, icon: 'error', duration: 2000 });
  },
  info: (message: string) => {
    Taro.showToast({ title: message, icon: 'none', duration: 2000 });
  },
};

async function request<T>(
  url: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  data?: object,
  timeOut = 70000,
  headers?: { [key: string]: string },
  responseType?: keyof Taro.request.ResponseType,
) {
  const token = GetToken();

  const resp = await Taro.request<T>({
    url: BASE_URL + url,
    method,
    data: method === 'GET' ? data : JSON.stringify(data),
    timeout: timeOut,
    header: {
      'Content-Type': 'application/json',
      authorization: token ? `Bearer ${token}` : '',
      ...headers,
    },
    responseType,
  });

  if (resp.statusCode === 401) {
    Taro.removeStorageSync('token');
    Taro.reLaunch({ url: '/pages/login/index' }); // 跳转登录页
  }

  if (resp.statusCode >= 400) {
    Toast.fail(resp.data?.['message'] || '请求失败');
    throw new Error(resp.data?.['message'] || '请求失败');
  }

  return resp.data;
}

export function GET<T>(url: string, params?: object) {
  return request<T>(url, 'GET', params);
}

export function POST<T>(url: string, data?: object) {
  return request<T>(url, 'POST', data);
}

export function PUT<T>(url: string, data?: object) {
  return request<T>(url, 'PUT', data);
}

export function DELETE<T>(url: string, data?: object) {
  return request<T>(url, 'DELETE', data);
}

export { Toast };
