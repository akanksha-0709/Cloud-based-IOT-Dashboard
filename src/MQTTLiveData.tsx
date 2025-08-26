// React MQTT client for live IoT data
import React, { useEffect, useState } from 'react';
import mqtt, { MqttClient } from 'mqtt';

interface DeviceData {
  id: string;
  value: number;
  timestamp: number;
}

const MQTT_BROKER = 'ws://test.mosquitto.org:8081'; // Use AWS IoT Core WebSocket endpoint in production
const TOPIC = 'iot/devices/data';

export default function MQTTLiveData() {
  const [deviceData, setDeviceData] = useState<DeviceData[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const client: MqttClient = mqtt.connect(MQTT_BROKER);
    client.on('connect', () => {
      setConnected(true);
      client.subscribe(TOPIC);
    });
    client.on('message', (topic: string, message: Buffer) => {
      if (topic === TOPIC) {
        try {
          const data: DeviceData = JSON.parse(message.toString());
          setDeviceData((prev: DeviceData[]) => [data, ...prev].slice(0, 20)); // keep last 20 messages
        } catch {}
      }
    });
    client.on('error', () => setConnected(false));
    return () => client.end();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <h2 className="text-xl font-bold mb-4 text-blue-700">Live IoT Device Data (MQTT)</h2>
      <div className="mb-2 text-sm text-gray-600">Status: {connected ? 'Connected' : 'Disconnected'}</div>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-blue-50">
            <th className="px-2 py-1 text-left">Device ID</th>
            <th className="px-2 py-1 text-left">Value</th>
            <th className="px-2 py-1 text-left">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {deviceData.map((d, i) => (
            <tr key={i} className="border-b">
              <td className="px-2 py-1">{d.id}</td>
              <td className="px-2 py-1">{d.value.toFixed(2)}</td>
              <td className="px-2 py-1">{new Date(d.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {deviceData.length === 0 && <div className="text-gray-400 mt-4">No live data received yet.</div>}
    </div>
  );
}
