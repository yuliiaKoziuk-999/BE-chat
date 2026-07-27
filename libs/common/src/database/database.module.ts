// libs/common/src/database/database.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const password = configService.get<string>('DB_PASSWORD');

        if (!password) {
          console.error('❌ DB_PASSWORD is not defined in .env file!');
        }

        return {
          dialect: 'postgres',
          host: configService.get<string>('DB_HOST'),
          port: configService.get<number>('DB_PORT'),
          username: configService.get<string>('DB_USER'),
          password: String(password),
          database: configService.get<string>('DB_NAME'),
          autoLoadModels: true,
          synchronize: true,
        };
      },
    }),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
