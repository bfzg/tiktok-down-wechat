import CryptoJS from 'crypto-js';

/**
 * 对字符串进行 MD5 加密
 * @param str 需要加密的字符串
 */
export function md5Encrypt(str: string): string {
  return CryptoJS.MD5(str).toString();
}
