import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CommonModule } from '@app/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '@app/common/models/user.model';
import { JwtModule } from '@nestjs/jwt';
import { UsersService } from 'apps/users/src/users.service';
import { Session } from '@app/common/models/session.model';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthMessageController } from './auth.message.contoller';

@Module({
  imports: [
    CommonModule,
    JwtModule.register({
      secret: 'your_secret_key',
      signOptions: { expiresIn: '1h' },
    }),
    SequelizeModule.forFeature([User, Session]),
    ClientsModule.register([
      {
        name: 'AUTH_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: 'localhost',
          port: 6379,
        },
      },
    ]),
  ],
  controllers: [AuthController, AuthMessageController],
  providers: [AuthService, UsersService],
  exports: [AuthService],
})
export class AuthModule {}
