import { createServer } from 'http';
import app from './src/app.js';

let server: any;

export const handler = async (event: any, context: any) => {
  if (!server) {
    server = createServer(app);
  }

  return new Promise((resolve) => {
    const handler = server(event, context);
    
    handler.then((response: any) => {
      resolve(response);
    }).catch((error: any) => {
      resolve({
        statusCode: 500,
        body: JSON.stringify({ error: error.message }),
      });
    });
  });
};
