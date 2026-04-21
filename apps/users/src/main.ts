import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { UsersModule } from './users.module';

async function bootstrap() {
  const app = await NestFactory.create(UsersModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Users Service')
    .setDescription('Документація мікросервісу користувачів')
    .setVersion('1.0')
    .addTag('users')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3003;
  await app.listen(port);
  console.log(
    `👤 Users microservice is running on: http://localhost:${port}/api`,
  );
}
bootstrap();
