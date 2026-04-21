import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CommonModule } from '@app/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '@app/common/models/user.model';

@Module({
  imports: [
    CommonModule,
    SequelizeModule.forFeature([User]), // <--- РЕЄСТРУЄМО МОДЕЛЬ ЯК РЕПОЗИТОРІЙ
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
