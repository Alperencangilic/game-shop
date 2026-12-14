import { Router } from 'express';

// Server-Sent Events for live stock/price updates and notifications.
// Each open browser tab keeps one HTTP connection open (GET /api/events); the server writes a line
// "data: {...}" to it whenever something changes. On the client, LiveContext.jsx reads them with EventSource.
const clients = new Set();

function send(res, event) {
  res.write(`data: ${JSON.stringify(event)}\n\n`);
}

// To everyone (e.g. stock or price changed)
export function publish(event) {
  for (const client of clients) send(client.res, event);
}

// Only to the tabs of one user (e.g. a new notification, wallet changed)
export function publishToUser(userId, event) {
  for (const client of clients) {
    if (client.userId === userId) send(client.res, event);
  }
}

export const eventsRouter = Router();

eventsRouter.get('/events', (req, res) => {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  res.flushHeaders();
  res.write('retry: 3000\n\n');

  const client = { res, userId: req.user?.id ?? null };
  clients.add(client);

  // A comment line every 25 s keeps proxies from closing an idle connection
  const ping = setInterval(() => res.write(': ping\n\n'), 25000);
  req.on('close', () => {
    clearInterval(ping);
    clients.delete(client);
  });
});
