import forge from 'node-forge';

function decryptWithPrivateKey(encryptedText) {
  const privateKeyPem = localStorage.getItem('privateKey');
  const privateKey = forge.pki.privateKeyFromPem(privateKeyPem);

  const decrypted = privateKey.decrypt(forge.util.decode64(encryptedText), 'RSA-OAEP', {
    md: forge.md.sha256.create(),
    mgf1: forge.mgf.mgf1.create(forge.md.sha256.create())
  });

  return decrypted;
}

export { decryptWithPrivateKey };
