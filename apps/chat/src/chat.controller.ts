import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger/dist/decorators';
import { CreateChatDto } from '@app/common/dto/create-chat.dto';
import { JwtAuthGuard } from '@app/common/guards/jwt-auth.guard';

@ApiTags('chat')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new chat' })
  @ApiResponse({
    status: 201,
    description: 'The chat has been successfully created.',
  })
  async createChat(@Body() createChatDto: CreateChatDto) {
    return await this.chatService.createChat(
      createChatDto.userIds,
      createChatDto.title || null,
    );
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all chats for a specific user' })
  async getUserChats(@Param('userId') userId: string) {
    return await this.chatService.getUserChats(userId);
  }

  @Get(':chatId/messages')
  @ApiOperation({ summary: 'Get message history for a chat' })
  async getChatMessages(
    @Param('chatId') chatId: string,
    @Query('limit') limit?: number,
  ) {
    return await this.chatService.getRecentMessages(chatId, limit);
  }
}
