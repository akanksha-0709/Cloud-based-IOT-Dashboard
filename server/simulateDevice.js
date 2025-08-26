// Simulate IoT device data and publish to MQTT topic
import mqtt from 'mqtt';

const mqttUrl = 'mqtt://test.mosquitto.org'; // Use AWS IoT endpoint for real devices
const client = mqtt.connect(mqttUrl);
const topic = 'iot/devices/data';

client.on('connect', () => {
  console.log('Simulator connected to MQTT broker');
  setInterval(() => {
    const data = {
      id: 'device-' + Math.floor(Math.random() * 5 + 1),
      value: Math.random() * 100,
      timestamp: Date.now()
    };
    client.publish(topic, JSON.stringify(data));
    console.log('Published:', data);
  }, 2000); // publish every 2 seconds
});
