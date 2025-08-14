import CryptoJS from "crypto-js";
export const encrypt = async ({ plaintext = "", passkey = process.env.ENC_KEY } = {}) => {
  return await CryptoJS.AES.encrypt(plaintext, passkey).toString();
};
export const decrypt = async ({ ciphertext = "", passkey = process.env.ENC_KEY  } = {}) => {
  return await CryptoJS.AES.decrypt(ciphertext, passkey).toString(
    CryptoJS.enc.Utf8
  );
};
