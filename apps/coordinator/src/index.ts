import swaggerHtml from '@/static/swagger.html';
import StatusController from '@/controllers/status.controller';
import StaticController from './controllers/static.controller';

const PORT = process.env.PORT || 3000;

const serveOptions = {
  port: PORT,
  routes: {
    '/': StatusController.getStatus,
    '/docs': swaggerHtml,
  },
  fetch: StaticController.getStatic,
};

const server = Bun.serve(serveOptions);

server.reload(serveOptions);

console.log(`Server running on http://localhost:${PORT}`);
