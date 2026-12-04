import { createServer } from 'node:http';
import { getInput } from './src/data/input.repository.js';

const server = createServer(async (req, res) => {

  res.setHeader(
    'Access-Control-Allow-Origin',
    'http://127.0.0.1:5500'
  );

  const match = req.url.match(
    /^\/api\/input\/(\d+)\/(\d+)$/
  );

  if (req.method === 'GET' && match) {
    try {
      const [, year, day] = match;

      const input = await getInput(year, day);

      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8'
      });

      res.end(input);

    } catch (error) {
      res.writeHead(500);
      res.end(error.message);
    }

  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Server running on http://127.0.0.1:3000');
});
