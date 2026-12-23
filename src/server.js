import { app } from './app.js';
import { config } from './config.js';

app.listen(config.port, config.host, (err) => {
  if (err) {
    console.error(`Could not start on port ${config.port}: ${err.message}`);
    process.exit(1);
  }
  console.log(`Backend running on http://${config.host}:${config.port}`);
});
