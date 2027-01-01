const path = require('path');
const express = require('express');

const ROOT_DIR = __dirname;
const BLOCKED_FILES = new Set([
  '/server.js',
  '/server.test.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
]);

function createApp(rootDir = ROOT_DIR) {
  const app = express();

  app.use((req, res, next) => {
    let decodedPath;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      return res.status(400).send('Bad Request');
    }

    const segments = decodedPath.split('/').filter(Boolean);
    if (
      BLOCKED_FILES.has(decodedPath) ||
      segments.some((seg) => seg.startsWith('.') || seg === 'node_modules')
    ) {
      return res.status(404).send('Not Found');
    }

    next();
  });

  app.use(
    express.static(rootDir, {
      index: 'index.html',
      dotfiles: 'ignore',
    })
  );

  app.get('/', (req, res) => {
    res.sendFile(path.join(rootDir, 'index.html'));
  });

  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = '0.0.0.0';
  const app = createApp();
  app.listen(port, host, () => {
    console.log(`Static portfolio server listening on http://${host}:${port}`);
  });
}

module.exports = { createApp };
