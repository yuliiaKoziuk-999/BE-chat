import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CommonModule } from '@app/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '@app/common/models/user.model';

@Module({
  imports: [CommonModule, SequelizeModule.forFeature([User])],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
