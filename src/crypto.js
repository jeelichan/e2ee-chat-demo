import sodium from 'libsodium-wrappers';

// Initialize the sodium library
export async function initCrypto() {
  await sodium.ready;
  return sodium;
}

// Generate a key pair for a user (for encryption)
export async function generateKeyPair() {
  const lib = await initCrypto();
  
  // crypto_box uses Curve25519 for key exchange
  const keyPair = lib.crypto_box_keypair();
  
  return {
    publicKey: lib.to_base64(keyPair.publicKey),
    privateKey: lib.to_base64(keyPair.privateKey),
    keyPair: keyPair // Keep the raw version too
  };
}

// Encrypt a message for a recipient
export async function encryptMessage(message, recipientPublicKey, senderPrivateKey) {
  const lib = await initCrypto();
  
  const recipientPubKey = lib.from_base64(recipientPublicKey);
  const senderPrivKey = lib.from_base64(senderPrivateKey);
  const nonce = lib.randombytes_buf(lib.crypto_box_NONCEBYTES);
  
  const ciphertext = lib.crypto_box_easy(
    message,
    nonce,
    recipientPubKey,
    senderPrivKey
  );
  
  return {
    ciphertext: lib.to_base64(ciphertext),
    nonce: lib.to_base64(nonce)
  };
}

// Decrypt a message from a sender
export async function decryptMessage(encryptedData, senderPublicKey, recipientPrivateKey) {
  const lib = await initCrypto();
  
  const ciphertext = lib.from_base64(encryptedData.ciphertext);
  const nonce = lib.from_base64(encryptedData.nonce);
  const senderPubKey = lib.from_base64(senderPublicKey);
  const recipientPrivKey = lib.from_base64(recipientPrivateKey);
  
  try {
    const decrypted = lib.crypto_box_open_easy(
      ciphertext,
      nonce,
      senderPubKey,
      recipientPrivKey
    );
    
    return lib.to_string(decrypted);
  } catch (error) {
    throw new Error('Decryption failed! Wrong keys or corrupted data.');
  }
}
