import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';
import { SequelizeModule } from '@nestjs/sequelize';
import { Chat } from '@app/common/models/chats.model';
import { Message } from '@app/common/models/messages.model';
import { ChatParticipant } from '@app/common/models/chat-participant.model';
import { DatabaseModule } from '@app/common/database/database.module';
import { User } from '@app/common/models/user.model';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from '@app/common/strategies/jwt.strategy';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: 'your_secret_key',
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    SequelizeModule.forFeature([User, Chat, Message, ChatParticipant]),
  ],
  controllers: [ChatController],
  providers: [ChatService, ChatGateway, JwtStrategy],
})
export class ChatModule {}
