import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CommonModule } from '@app/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '@app/common/models/user.model';
import { JwtModule } from '@nestjs/jwt';
import { UsersService } from 'apps/users/src/users.service';
import { Session } from '@app/common/models/session.model';

@Module({
  imports: [
    CommonModule,
    JwtModule.register({
      secret: 'your_secret_key', // Use an env variable in production!
      signOptions: { expiresIn: '1h' },
    }),
    SequelizeModule.forFeature([User, Session]),
  ],
  controllers: [AuthController],
  providers: [AuthService, UsersService],
})
export class AuthModule {}
