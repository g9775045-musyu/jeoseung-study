/**
 * src/utils/crypto.js - 개인정보 · 민감 데이터 보호용 AES-GCM 암호화 유틸리티
 * - 브라우저 내장 Web Crypto API(PBKDF2 + AES-256-GCM)를 사용하여
 *   데이터베이스 전달 및 저장 전에 민감한 사용자 정보를 안전하게 암호화합니다.
 */

const SALT_TEXT = 'jeoseung-study-local-salt-v1';

/** 사용자 비밀번호/키 문자열에서 AES-256-GCM 암호화 키를 유도합니다. */
async function deriveAesKey(secretPhrase) {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(secretPhrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: enc.encode(SALT_TEXT),
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

function bytesToBase64(bytes) {
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * 문자열(또는 JSON)을 AES-256-GCM으로 암호화하여 Base64 문자열로 반환합니다.
 */
export async function encryptSensitiveText(plainText, secretPhrase) {
  if (!plainText) return '';
  const key = await deriveAesKey(secretPhrase);
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(String(plainText));

  const cipherBuffer = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoded
  );

  const combined = new Uint8Array(iv.length + cipherBuffer.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuffer), iv.length);
  return bytesToBase64(combined);
}

/**
 * AES-256-GCM으로 암호화된 Base64 문자열을 원본 평문으로 복호화합니다.
 */
export async function decryptSensitiveText(encryptedBase64, secretPhrase) {
  if (!encryptedBase64) return '';
  const key = await deriveAesKey(secretPhrase);
  const combined = base64ToBytes(encryptedBase64);
  const iv = combined.slice(0, 12);
  const cipherBytes = combined.slice(12);

  const plainBuffer = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    cipherBytes
  );
  return new TextDecoder().decode(plainBuffer);
}
