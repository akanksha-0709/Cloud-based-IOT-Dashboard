# Cloud-Based IoT Dashboard

A full-stack dashboard for real-time IoT device monitoring, built with React, Vite, Tailwind CSS, Node.js, MQTT, AWS IoT Core, and DynamoDB.

## Features
- Real-time device data via MQTT
- Kanban board for project/task management
- Device data chart visualization (Chart.js)
- AWS IoT Core and DynamoDB integration (backend)
- Device simulation scripts for testing
- Modern UI with Tailwind CSS and Lucide icons

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm
- AWS account (for IoT Core/DynamoDB integration)

### Installation
1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd Cloud-Based IOT dashboard/project
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the frontend:
   ```sh
   npm run dev
   ```
   The dashboard will be available at [http://localhost:5173/](http://localhost:5173/).

### Backend/API
- The backend server is located in the `server/` directory.
- To run the backend:
   ```sh
   cd ../server
   npm install
   node index.js
   ```
- Configure AWS credentials in `server/awsConfig.js`.

### Device Simulation
- Simulate device data with:
   ```sh
   node simulateDevice.js
   ```
- Use `realDeviceTemplate.js` for real device integration.

## Project Structure
```
project/
  src/
    App.tsx           # Main dashboard UI
    MQTTLiveData.tsx  # Live MQTT data component
    DeviceDataChart.tsx # Device data chart
    ....
  server/
    index.js          # Express backend/API
    awsConfig.js      # AWS SDK config
    simulateDevice.js # Device simulation script
    realDeviceTemplate.js # Real device template
  package.json
  vite.config.ts
  tailwind.config.js
  README.md
```

## Testing
- Unit, integration, and E2E tests recommended (see Kanban board for tasks).
- Suggested tools: Jest, React Testing Library, Supertest, Playwright, Cypress.

## Deployment
- Use Vercel, Netlify, or AWS Amplify for frontend hosting.
- Use AWS Lambda/EC2 for backend/API.
- Set up CI/CD for automated deployment.

## Contributing
Pull requests and issues are welcome!

## License
MIT
# IoT Dashboard Server

This is the backend for the Cloud-Based IoT Dashboard project. It uses Express.js, MQTT, and AWS DynamoDB to simulate and serve IoT device data.

## Features
- Connects to MQTT broker (simulated or AWS IoT Core)
- Receives device data and (optionally) stores in DynamoDB
- Provides API endpoint to fetch device data

## Usage
1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the server:
   ```sh
   npm start
   ```
3. The API will be available at `http://localhost:4000/api/devices`

## Configuration
- Update MQTT broker URL and AWS credentials in `index.js` as needed.
- DynamoDB table name: `IoTDeviceData` (must exist in your AWS account).
