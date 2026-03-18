import { KJUR } from "jsrsasign";
import axios from "axios";

/**
 * Send a device-bound signed request
 * @param {string} url - API endpoint
 * @param {object} payload - Request payload or query params
 * @param {string} method - Optional: GET, POST, PATCH, DELETE (default POST)
 */
export async function sendSignedRequest(url, payload = {}, method = "POST") {
  const privateKeyPem = localStorage.getItem("privateKey");
  if (!privateKeyPem) throw new Error("Private key not found on device");

  const deviceId = localStorage.getItem("deviceId");
  if (!deviceId) throw new Error("Device ID not found");

  // Attach device ID to payload
  payload.device_id = deviceId;

  // Canonical payload string (sort keys)
  const payloadStr = JSON.stringify(payload, Object.keys(payload).sort());

  // Sign payload
  const sig = new KJUR.crypto.Signature({ alg: "SHA256withRSA" });
  sig.init(privateKeyPem);
  sig.updateString(payloadStr);
  const signatureB64 = btoa(sig.sign()); // base64

  // JWT token
  const token = localStorage.getItem("access_token");
  if (!token) throw new Error("JWT token not found");

  // Axios config
  const config = {
    method: method.toLowerCase(),
    url: url,
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
      "X-Device-Signature": signatureB64,
    },
  };

  // Attach payload: GET → params, others → body
  if (method.toUpperCase() === "GET") {
    config.params = payload;
  } else {
    config.data = payload;
  }

  const response = await axios(config);
  return response.data;
}
