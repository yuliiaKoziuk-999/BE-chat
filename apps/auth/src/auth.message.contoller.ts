import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { AuthService } from './auth.service';
import { LoginDto } from '@app/common/dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Controller()
export class AuthMessageController {
  constructor(
    private readonly authService: AuthService,
    private jwtService: JwtService,
  ) {}

  @MessagePattern('login_user')
  async handleLogin(data: LoginDto) {
    try {
      const response = await this.authService.login(data.email, data.password);

      console.log(`User ${data.email} successfully logged in via Redis`);

      return response;
    } catch (error: any) {
      const errorMessage = error?.message || 'Internal Server Error';
      console.error('Login error in microservice:', errorMessage);

      return {
        status: 'error',
        message: errorMessage,
        statusCode: 401,
      };
    }
  }

  @MessagePattern('validate_token')
  // eslint-disable-next-line @typescript-eslint/require-await
  async validateToken(payload: { token: string }) {
    try {
      return this.jwtService.verify(payload.token);
    } catch (e) {
      return console.log(e);
    }
  }
}
