// DeviceDataChart.tsx - Chart for IoT device data visualization
import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface DeviceData {
  id: string;
  value: number;
  timestamp: number;
}

export default function DeviceDataChart() {
  const [data, setData] = useState<DeviceData[]>([]);

  useEffect(() => {
    fetch('/api/devices')
      .then(res => res.json())
      .then(items => setData(items || []));
  }, []);

  const chartData = {
    labels: data.map(d => new Date(d.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: 'Device Value',
        data: data.map(d => d.value),
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <h2 className="text-xl font-bold mb-4 text-blue-700">Device Data Chart</h2>
      <Line data={chartData} />
      {data.length === 0 && <div className="text-gray-400 mt-4">No data available.</div>}
    </div>
  );
}
