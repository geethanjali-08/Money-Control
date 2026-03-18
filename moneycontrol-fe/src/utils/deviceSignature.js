// utils/deviceSignature.js
export function getDeviceSignature() {
  const deviceInfo = `${navigator.userAgent}-${navigator.language}-${screen.width}x${screen.height}`;
  return btoa(deviceInfo); // simple base64 encoding
}

// generate unique device ID
export function getDeviceId() {
  let deviceId = localStorage.getItem("deviceId");
  if (!deviceId) {
    deviceId = "device_" + Math.random().toString(36).substring(2, 10);
    localStorage.setItem("deviceId", deviceId);
  }
  return deviceId;
}
