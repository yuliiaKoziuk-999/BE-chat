import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import * as swaggerUi from 'swagger-ui-express';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);
  app.enableCors();

  const server = app.getHttpAdapter().getInstance();

  server.use('/docs', swaggerUi.serve);
  server.get(
    '/docs',
    swaggerUi.setup(null, {
      explorer: true,
      swaggerOptions: {
        urls: [
          { url: 'http://localhost:3001/api-json', name: 'Auth Service' },
          { url: 'http://localhost:3002/api-json', name: 'Chat Service' },
          { url: 'http://localhost:3003/api-json', name: 'Users Service' },
        ],
        persistAuthorization: true,
      },
      customOptions: {
        authAction: {
          JWT: {
            name: 'JWT',
            schema: {
              type: 'apiKey',
              in: 'header',
              name: 'Authorization',
              description: 'Type into the box: Bearer <token>',
            },
            value: 'Bearer <JWT>',
          },
        },
      },
    }),
  );

  await app.listen(3000);
  console.log('🚀 API Gateway: http://localhost:3000/docs');
}

bootstrap();
