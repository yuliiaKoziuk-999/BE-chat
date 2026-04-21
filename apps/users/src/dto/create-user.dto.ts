import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'julia@example.com' })
  @IsEmail()
  email!: string; // Додали ! перед двокрапкою

  @ApiProperty({ example: 'yuliia_koziuk' })
  @IsString()
  username!: string; // Додали !

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(6)
  password!: string; // Додали !
}

export class UpdateUserDto {
  @ApiProperty({ example: 'new_name', required: false })
  @IsString()
  username?: string; // Тут знак питання вже є, тому ! не потрібен
}
