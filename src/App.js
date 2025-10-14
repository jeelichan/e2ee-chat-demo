import { generateKeyPair, encryptMessage, decryptMessage } from './crypto';
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  // State for Alice and Bob's keys
  const [aliceKeys, setAliceKeys] = useState(null);
  const [bobKeys, setBobKeys] = useState(null);
  
  // State for the message flow
  const [messageInput, setMessageInput] = useState('Hello Bob! This is a secret message.');
  const [encrypted, setEncrypted] = useState(null);
  const [decrypted, setDecrypted] = useState('');
  
  const [loading, setLoading] = useState(true);

  // Generate keys for both Alice and Bob when app loads
  useEffect(() => {
    Promise.all([
      generateKeyPair(), // Alice's keys
      generateKeyPair()  // Bob's keys
    ]).then(([alice, bob]) => {
      console.log('Alice keys:', alice);
      console.log('Bob keys:', bob);
      setAliceKeys(alice);
      setBobKeys(bob);
      setLoading(false);
    });
  }, []);

  // Alice encrypts a message for Bob
  const handleEncrypt = async () => {
    try {
      const encryptedData = await encryptMessage(
        messageInput,
        bobKeys.publicKey,      // Bob's public key
        aliceKeys.privateKey    // Alice's private key
      );
      setEncrypted(encryptedData);
      setDecrypted(''); // Clear previous decryption
      console.log('Encrypted:', encryptedData);
    } catch (error) {
      alert('Encryption failed: ' + error.message);
    }
  };

  // Bob decrypts the message from Alice
  const handleDecrypt = async () => {
    try {
      const decryptedMessage = await decryptMessage(
        encrypted,
        aliceKeys.publicKey,   // Alice's public key
        bobKeys.privateKey     // Bob's private key
      );
      setDecrypted(decryptedMessage);
      console.log('Decrypted:', decryptedMessage);
    } catch (error) {
      alert('Decryption failed: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="App">
        <header className="App-header">
          <p>Loading crypto library...</p>
        </header>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header" style={{ maxWidth: '800px' }}>
        <h1>🔐 E2EE Chat Demo - Phase 1</h1>
        <p style={{ fontSize: '14px', opacity: 0.8 }}>
          Testing end-to-end encryption between Alice and Bob
        </p>

        {/* Key Display */}
        <div style={{ width: '100%', textAlign: 'left', marginTop: '30px' }}>
          <div style={{ marginBottom: '20px', padding: '15px', background: '#1e293b', borderRadius: '8px' }}>
            <h3 style={{ margin: '0 0 10px 0' }}>👩 Alice's Public Key</h3>
            <code style={{ fontSize: '11px', wordBreak: 'break-all' }}>
              {aliceKeys.publicKey}
            </code>
          </div>

          <div style={{ marginBottom: '20px', padding: '15px', background: '#1e293b', borderRadius: '8px' }}>
            <h3 style={{ margin: '0 0 10px 0' }}>👨 Bob's Public Key</h3>
            <code style={{ fontSize: '11px', wordBreak: 'break-all' }}>
              {bobKeys.publicKey}
            </code>
          </div>
        </div>

        {/* Message Input */}
        <div style={{ width: '100%', marginTop: '20px' }}>
          <h3 style={{ textAlign: 'left' }}>1️⃣ Alice writes a message:</h3>
          <textarea
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            style={{
              width: '100%',
              minHeight: '80px',
              padding: '10px',
              fontSize: '14px',
              borderRadius: '8px',
              border: '2px solid #3b82f6',
              background: '#1e293b',
              color: 'white'
            }}
          />
          <button
            onClick={handleEncrypt}
            style={{
              marginTop: '10px',
              padding: '12px 24px',
              fontSize: '16px',
              background: '#3b82f6',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            🔒 Encrypt for Bob
          </button>
        </div>

        {/* Encrypted Message */}
        {encrypted && (
          <div style={{ width: '100%', marginTop: '30px' }}>
            <h3 style={{ textAlign: 'left' }}>2️⃣ Encrypted Message (sent over network):</h3>
            <div style={{ padding: '15px', background: '#dc2626', borderRadius: '8px' }}>
              <p style={{ fontSize: '12px', margin: '0 0 5px 0' }}>Ciphertext:</p>
              <code style={{ fontSize: '10px', wordBreak: 'break-all' }}>
                {encrypted.ciphertext}
              </code>
              <p style={{ fontSize: '12px', margin: '10px 0 5px 0' }}>Nonce:</p>
              <code style={{ fontSize: '10px', wordBreak: 'break-all' }}>
                {encrypted.nonce}
              </code>
            </div>
            
            <p style={{ fontSize: '13px', marginTop: '10px', opacity: 0.7 }}>
              ☝️ This gibberish is what travels over the network. No one can read it without Bob's private key!
            </p>

            <button
              onClick={handleDecrypt}
              style={{
                marginTop: '15px',
                padding: '12px 24px',
                fontSize: '16px',
                background: '#10b981',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              🔓 Bob Decrypts
            </button>
          </div>
        )}

        {/* Decrypted Message */}
        {decrypted && (
          <div style={{ width: '100%', marginTop: '30px' }}>
            <h3 style={{ textAlign: 'left' }}>3️⃣ Bob reads the message:</h3>
            <div style={{ 
              padding: '20px', 
              background: '#10b981', 
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              {decrypted}
            </div>
            <p style={{ fontSize: '13px', marginTop: '10px', opacity: 0.7 }}>
              ✅ Decryption successful! Only Bob (with his private key) can read this.
            </p>
          </div>
        )}

        {/* Phase 1 Complete */}
        <div style={{ 
          width: '100%', 
          marginTop: '40px', 
          padding: '20px', 
          background: '#059669',
          borderRadius: '8px'
        }}>
          <h2 style={{ margin: '0 0 10px 0' }}>🎉 Phase 1 Complete!</h2>
          <p style={{ margin: 0, fontSize: '14px' }}>
            You've successfully implemented:<br/>
            ✅ Key generation<br/>
            ✅ End-to-end encryption<br/>
            ✅ End-to-end decryption<br/>
            <br/>
            Next: Build two-tab demo where Alice and Bob are separate browser tabs!
          </p>
        </div>
      </header>
    </div>
  );
}

export default App;
