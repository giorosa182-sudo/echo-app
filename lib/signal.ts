
import { KeyHelper, SessionBuilder, SessionCipher, SignalProtocolAddress } from '@privacyresearch/libsignal-protocol-typescript';

// A basic in-memory store for the Signal Protocol
class SignalProtocolStore {
  private preKeys: { [key: number]: any } = {};
  private signedPreKeys: { [key: number]: any } = {};
  private identityKey: any = null;

  constructor() {}

  put(key: string, value: any) {
    this[key] = value;
  }

  get(key: string, defaultValue: any) {
    if (key === null || key === undefined) throw new Error('key is null or undefined');
    if (key in this) {
      return this[key];
    }
    return defaultValue;
  }

  remove(key: string) {
    if (key === null || key === undefined) throw new Error('key is null or undefined');
    delete this[key];
  }

  async getIdentityKeyPair() {
    return this.identityKey;
  }

  async getLocalRegistrationId() {
    return this.get('registrationId', null);
  }

  async isTrustedIdentity(identifier: string, identityKey: ArrayBuffer) {
    // In a real app, you would need to verify the identity of the other user
    return true;
  }

  async loadPreKey(keyId: number) {
    return this.preKeys[keyId];
  }

  async storePreKey(keyId: number, keyPair: any) {
    this.preKeys[keyId] = keyPair;
  }

  async loadSignedPreKey(keyId: number) {
    return this.signedPreKeys[keyId];
  }

  async storeSignedPreKey(keyId: number, keyPair: any) {
    this.signedPreKeys[keyId] = keyPair;
  }

  async storeSession(identifier: string, session: any) {
    this.put(identifier, session);
  }

  async loadSession(identifier: string) {
    return this.get(identifier, null);
  }

  async removeSession(identifier: string) {
    this.remove(identifier);
  }

  async removeAllSessions(identifier: string) {
    // In a real app, you would iterate and remove all sessions for the identifier
    this.remove(identifier);
  }
}

export const store = new SignalProtocolStore();

export async function generateIdentityKeys() {
  const registrationId = KeyHelper.generateRegistrationId();
  const identityKeyPair = await KeyHelper.generateIdentityKeyPair();
  store.put('registrationId', registrationId);
  store.put('identityKey', identityKeyPair);
  return { registrationId, identityKeyPair };
}

export async function generatePreKeys() {
  const preKey = await KeyHelper.generatePreKey(1);
  const signedPreKey = await KeyHelper.generateSignedPreKey(store.get('identityKey', null), 1);
  store.storePreKey(preKey.keyId, preKey.keyPair);
  store.storeSignedPreKey(signedPreKey.keyId, signedPreKey.keyPair);
  return { preKey, signedPreKey };
}

export async function buildSession(address: SignalProtocolAddress, preKeyBundle: any) {
  const sessionBuilder = new SessionBuilder(store, address);
  await sessionBuilder.processPreKey(preKeyBundle);
}

export async function encryptMessage(address: SignalProtocolAddress, message: string) {
  const sessionCipher = new SessionCipher(store, address);
  const ciphertext = await sessionCipher.encrypt(Buffer.from(message));
  return ciphertext;
}

export async function decryptMessage(address: SignalProtocolAddress, ciphertext: any) {
  const sessionCipher = new SessionCipher(store, address);
  const plaintext = await sessionCipher.decryptPreKeyWhisperMessage(ciphertext.body, 'binary');
  return Buffer.from(plaintext).toString();
}
