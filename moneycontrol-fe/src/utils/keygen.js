import forge from 'node-forge';

function generateKeyPair(){
    const keypair = forge.pki.rsa.generateKeyPair({ bits: 2048, e: 0x10001 });
    const publicKey = forge.pki.publicKeyToPem(keypair.publicKey);
    const privateKey = forge.pki.privateKeyToPem(keypair.privateKey);
    localStorage.setItem('privateKey', privateKey);
    return publicKey;
}

export { generateKeyPair };