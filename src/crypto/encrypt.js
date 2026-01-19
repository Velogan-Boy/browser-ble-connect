//  as per the doc: AES-128-CBC, Zero IV, PKCS#7, HEX, newline
export async function encryptJson(jsonObj) {
   const encoder = new TextEncoder();
   const plaintext = encoder.encode(JSON.stringify(jsonObj));

   const keyBytes = encoder.encode('XfzO0zHmEImF98dV');

   const iv = new Uint8Array(16);

   const cryptoKey = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-CBC' }, false, ['encrypt']);

   const encrypted = await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, cryptoKey, plaintext);

   return [...new Uint8Array(encrypted)].map((b) => b.toString(16).padStart(2, '0')).join('') + '\n';
}


