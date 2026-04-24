import { Body, Controller, Delete, Inject, Param, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from '@app/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { UsersService } from 'apps/users/src/users.service';
import { LoginDto } from '@app/common/dto/login.dto';
import { UserResponseDto } from '@app/common/response-schemes/user.response';
import { ClientProxy } from '@nestjs/microservices';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject('AUTH_SERVICE') private client: ClientProxy,
    private readonly usersService: UsersService,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiCreatedResponse({
    description: 'User successfully registered',
    type: UserResponseDto,
  })
  @ApiConflictResponse({ description: 'Email already exists' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user and return JWT' })
  // eslint-disable-next-line @typescript-eslint/require-await
  async login(@Body() loginDto: LoginDto) {
    // return this.authService.login(loginDto.email, loginDto.password);
    return this.client.send('login_user', loginDto);
  }

  @ApiBearerAuth()
  // @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
