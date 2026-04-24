import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { UsersModule } from './users.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(UsersModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Users Service')
    .setDescription('Документація мікросервісу користувачів')
    .setVersion('1.0')
    .addBearerAuth(
      // <--- THIS PART IS CRITICAL
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'bearer', // This name must match the one in @ApiBearerAuth('bearer') if you specified one
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.REDIS,
    options: {
      host: 'localhost',
      port: 6379,
    },
  });

  await app.startAllMicroservices();

  await app.listen(3003);
}
bootstrap();
