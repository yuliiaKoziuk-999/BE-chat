import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '@app/common/models/user.model';
import { CreateUserDto, UpdateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  async create(dto: CreateUserDto) {
    // 1. Перевіряємо, чи імейл вже зайнятий
    const existingUser = await this.userModel.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      // Якщо знайшли — кидаємо помилку 409
      throw new ConflictException('User with this email already exists');
    }

    // 2. Якщо все ок — хешуємо пароль
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(dto.password, saltRounds);

    const newUser = await this.userModel.create({
      ...dto,
      password: hashedPassword,
      name: dto.username,
    });

    const userJson = newUser.get({ plain: true });
    delete userJson.password;

    return userJson;
  }

  async findAll() {
    return await this.userModel.findAll();
  }

  async findOne(id: string) {
    const user = await this.userModel.findByPk(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.findOne(id);
    return await user.update({ name: dto.username });
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    await user.destroy();
    return { deleted: true };
  }
}
