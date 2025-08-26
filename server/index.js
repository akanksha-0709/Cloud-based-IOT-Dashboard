// Basic Express server with MQTT and DynamoDB stubs
import express from 'express';
import cors from 'cors';
import mqtt from 'mqtt';
import { dynamo, iot } from './awsConfig.js';

const app = express();
app.use(cors());
app.use(express.json());

// DynamoDB config (update with your credentials/region)
AWS.config.update({ region: 'us-east-1' });
// DynamoDB client is imported from awsConfig.js

// MQTT client (local broker for simulation, update for AWS IoT Core)
const mqttUrl = 'mqtt://test.mosquitto.org'; // Use AWS IoT endpoint in production
const mqttClient = mqtt.connect(mqttUrl);

mqttClient.on('connect', () => {
  console.log('MQTT connected');
  mqttClient.subscribe('iot/devices/data');
});

mqttClient.on('message', (topic, message) => {
  // Store message in DynamoDB
  const data = JSON.parse(message.toString());
  console.log('Received MQTT message:', data);
  dynamo.put({
    TableName: 'IoTDeviceData',
    Item: data
  }, (err, res) => {
    if (err) console.error('DynamoDB error:', err);
  });
});

// API endpoint to get device data (stub)
app.get('/api/devices', (req, res) => {
  // DynamoDB scan (table name must exist)
  dynamo.scan({ TableName: 'IoTDeviceData' }, (err, data) => {
    if (err) return res.status(500).json({ error: err });
    res.json(data.Items);
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
