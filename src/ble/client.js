const NUS_SERVICE = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const WRITE_CHAR = '6e400002-b5a3-f393-e0a9-e50e24dcca9e';
const NOTIFY_CHAR = '6e400003-b5a3-f393-e0a9-e50e24dcca9e';

export class WebBleClient {
   async connect(onNotify) {
      this.device = await navigator.bluetooth.requestDevice({
         acceptAllDevices: true,
         optionalServices: [NUS_SERVICE],
      });

      const server = await this.device.gatt.connect();
      const service = await server.getPrimaryService(NUS_SERVICE);

      this.writeChar = await service.getCharacteristic(WRITE_CHAR);
      this.notifyChar = await service.getCharacteristic(NOTIFY_CHAR);

      await this.notifyChar.startNotifications();

      this.notifyChar.addEventListener('characteristicvaluechanged', (e) => {
         const msg = new TextDecoder().decode(e.target.value);
         onNotify(msg);
      });
   }

   async write(data) {
      const encoder = new TextEncoder();
      const CHUNK = 180; // https://stackoverflow.com/questions/77766332/is-there-a-way-to-send-large-chunk-of-data-over-ble-in-javascript

      for (let i = 0; i < data.length; i += CHUNK) {
         const chunk = data.slice(i, i + CHUNK);
         await this.writeChar.writeValue(encoder.encode(chunk));
      }
   }
}


