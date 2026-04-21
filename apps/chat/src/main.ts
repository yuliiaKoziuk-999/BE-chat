import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ChatModule } from './chat.module';

async function bootstrap() {
  const app = await NestFactory.create(ChatModule);

  // Дозволяємо CORS, щоб Гейтвей міг забрати JSON
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Chat Service')
    .setDescription('Документація мікросервісу чатів')
    .setVersion('1.0')
    .addTag('chat')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  // Налаштовуємо шлях /api, щоб був доступний /api-json
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3002;
  await app.listen(port);
  console.log(
    `💬 Chat microservice is running on: http://localhost:${port}/api`,
  );
}
bootstrap();
