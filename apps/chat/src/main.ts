import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ChatModule } from './chat.module';

async function bootstrap() {
  const app = await NestFactory.create(ChatModule);

  // Дозволяємо запити з інших портів (фронтенд, шлюз)
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Chat Service')
    .setDescription('Документація мікросервісу чатів')
    .setVersion('1.0')
    .addTag('chat')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Введіть JWT токен',
        in: 'header',
      },
      'bearer',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3002;
  await app.listen(port);

  console.log(
    `💬 Chat microservice is running on: http://localhost:${port}/api`,
  );
}
bootstrap();
