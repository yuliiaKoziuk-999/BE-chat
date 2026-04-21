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
      explorer: true, // ← ОЦЕ ОБОВ'ЯЗКОВО — показує dropdown
      swaggerOptions: {
        urls: [
          { url: 'http://localhost:3001/api-json', name: 'Auth Service' },
          { url: 'http://localhost:3002/api-json', name: 'Chat Service' },
          { url: 'http://localhost:3003/api-json', name: 'Users Service' },
        ],
        urls_primary_name: 'Auth Service',
      },
    }),
  );

  await app.listen(3000);
  console.log('🚀 API Gateway: http://localhost:3000/docs');
}

bootstrap();
