import { redisClient } from '@repo/redis';
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

async function main() {
  const sub = await redisClient();
  await sub.subscribe('prices', (message) => {
    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(message);
      }
    });
  });
}
main();
