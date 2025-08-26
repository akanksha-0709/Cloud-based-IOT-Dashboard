// AWS SDK configuration for DynamoDB and IoT Core
import AWS from 'aws-sdk';

AWS.config.update({
  region: 'us-east-1', // Change to your AWS region
  accessKeyId: 'YOUR_AWS_ACCESS_KEY_ID', // Replace with your AWS credentials
  secretAccessKey: 'YOUR_AWS_SECRET_ACCESS_KEY',
});

export const dynamo = new AWS.DynamoDB.DocumentClient();
export const iot = new AWS.Iot();
