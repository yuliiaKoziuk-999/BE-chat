import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'; // Додай імпорт
import { AuthModule } from './auth.module';

async function bootstrap() {
  const app = await NestFactory.create(AuthModule);
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Auth Service')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // 'api' створить шлях /api та /api-json

  await app.listen(process.env.port ?? 3001);
  console.log('Auth microservice is running on: http://localhost:3001');
}
bootstrap();
