import Taro from "@tarojs/taro";

// ===== LocalStorage 封装 =====
export const getLocalStorage = <T>(key: string): T | null => {
  try {
    const data = Taro.getStorageSync(key);
    return data ? (data as T) : null;
  } catch (err) {
    return null;
  }
};

export const setLocalStorage = (key: string, value: any) => {
  try {
    Taro.setStorageSync(key, value);
  } catch (err) {
    console.error("setLocalStorage error:", err);
  }
};

export const removeLocalStorage = (key: string) => {
  try {
    Taro.removeStorageSync(key);
  } catch (err) {
    console.error("removeLocalStorage error:", err);
  }
};

// ===== SessionStorage 替代实现 =====
// 小程序里没有 sessionStorage，
// 可以通过一个命名空间来模拟：
const SESSION_PREFIX = "__session__";

export const getSessionStorage = <T>(key: string): T | null => {
  return getLocalStorage<T>(`${SESSION_PREFIX}${key}`);
};

export const setSessionStorage = (key: string, value: any) => {
  setLocalStorage(`${SESSION_PREFIX}${key}`, value);
};

export const removeSessionStorage = (key: string) => {
  removeLocalStorage(`${SESSION_PREFIX}${key}`);
};

// ===== 业务相关 =====
export function GetToken() {
  return Taro.getStorageSync("token") as string;
}

export function SetToken(token: string) {
  setLocalStorage("token", token);
}

export function SetUserInfo<T>(userInfo: T) {
  setLocalStorage("userInfo", userInfo);
}

export function GetUserInfo<T>() {
  return getLocalStorage<T>("userInfo");
}

export function Logout() {
  removeLocalStorage("token");
  removeLocalStorage("userInfo");
}
