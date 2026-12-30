import { app } from './app.js';
import { config } from './config.js';
import { dispatchEmails } from './notifications/outbox.js';

app.listen(config.port, config.host, () => {
  dispatchEmails();
  console.log(`API listening on ${config.host}:${config.port}`);
});
