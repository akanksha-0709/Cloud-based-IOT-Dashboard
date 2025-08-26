// Template for connecting a real device to AWS IoT Core using MQTT
// Replace the endpoint, certs, and keys with your device credentials
import mqtt from 'mqtt';
import fs from 'fs';

const host = 'YOUR_AWS_IOT_ENDPOINT'; // e.g., 'a1b2c3d4e5f6g7.iot.us-east-1.amazonaws.com'
const port = 8883;
const clientId = 'myRealDevice';
const topic = 'iot/devices/data';

const options = {
  host,
  port,
  protocol: 'mqtts',
  clientId,
  key: fs.readFileSync('PATH_TO_PRIVATE_KEY'),
  cert: fs.readFileSync('PATH_TO_CERTIFICATE'),
  ca: fs.readFileSync('PATH_TO_ROOT_CA'),
};

const client = mqtt.connect(options);

client.on('connect', () => {
  console.log('Real device connected to AWS IoT Core');
  setInterval(() => {
    const data = {
      id: clientId,
      value: Math.random() * 100,
      timestamp: Date.now()
    };
    client.publish(topic, JSON.stringify(data));
    console.log('Published:', data);
  }, 5000); // publish every 5 seconds
});
