import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  IsUUID,
  IsDateString,
  IsNotEmpty,
} from 'class-validator';

export class UserResponseDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Unique identifier (UUID v4)',
  })
  @IsUUID(4)
  @IsNotEmpty()
  id!: string;

  @ApiProperty({
    example: 'yuliia@example.com',
    description: 'User email address',
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    example: 'yuliia_koziuk',
    description: 'Display name of the user',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: '2026-04-22T10:00:00.000Z',
    description: 'Creation timestamp',
  })
  @IsDateString()
  createdAt!: Date;

  @ApiProperty({
    example: '2026-04-22T10:00:00.000Z',
    description: 'Last update timestamp',
  })
  @IsDateString()
  updatedAt!: Date;
}
