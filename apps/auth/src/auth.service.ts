import { Injectable, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '@app/common/models/user.model'; // шлях до моделі
import { RegisterDto } from '@app/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User, // Впроваджуємо модель Sequelize
  ) {}

  async register(dto: RegisterDto) {
    const { email, password, username } = dto;

    // 1. Перевіряємо, чи такий користувач вже існує
    const existingUser = await this.userModel.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // 2. Хешуємо пароль
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Створюємо запис у базі
    // Sequelize сам згенерує UUID завдяки defaultValue: DataType.UUIDV4
    const newUser = await this.userModel.create({
      email,
      password: hashedPassword,
      name: username, // записуємо username в поле name, як у нашій моделі
    });

    // Повертаємо дані без пароля
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...result } = newUser.toJSON();
    return result;
  }
}
