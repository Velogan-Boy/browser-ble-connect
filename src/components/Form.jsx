import { useState } from 'react';
import { encryptJson } from '../crypto/encrypt';
import { WebBleClient } from '../ble/client';

export default function Form() {
   const [channels, setChannels] = useState({
      CH1: 30,
      CH2: 60,
      CH3: 100,
   });

   const [status, setStatus] = useState('Not connected');
   const [ble] = useState(() => new WebBleClient());

   const connectBle = async () => {
      try {
         await ble.connect((msg) => {
            setStatus(`ACK: ${msg}`);
         });
         setStatus('BLE connected');
      } catch (e) {
         console.error(e);
         setStatus('BLE connection failed');
      }
   };

   const sendConfig = async () => {
      try {
         const encrypted = await encryptJson(channels);
         console.log('Encrypted HEX:', encrypted);

         await ble.write(encrypted);
      } catch (e) {
         console.error(e);
         setStatus('Send failed');
      }
   };

   return (
      <div style={{ padding: 24, maxWidth: 420 }}>
         <h2>Smart Meter Provisioning</h2>

         <button onClick={connectBle}>Connect BLE</button>

         <div style={{ marginTop: 20 }}>
            {Object.keys(channels).map((ch) => (
               <div key={ch} style={{ marginBottom: 10 }}>
                  <label>{ch}</label>
                  <input
                     type="number"
                     value={channels[ch]}
                     onChange={(e) =>
                        setChannels({
                           ...channels,
                           [ch]: Number(e.target.value),
                        })
                     }
                     style={{ marginLeft: 10 }}
                  />
               </div>
            ))}
         </div>

         <button onClick={sendConfig} style={{ marginTop: 20 }}>
            Send Configuration
         </button>

         <p style={{ marginTop: 20 }}>
            <strong>Status:</strong> {status}
         </p>
      </div>
   );
}

