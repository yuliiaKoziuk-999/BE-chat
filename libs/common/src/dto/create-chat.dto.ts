// apps/chat/src/dto/create-chat.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class CreateChatDto {
  @ApiProperty({
    example: ['uuid-1', 'uuid-2'],
    description: 'Array of user IDs',
  })
  userIds!: string[];

  @ApiProperty({
    example: 'My Team Chat',
    required: false,
    description: 'Title for group chats',
  })
  title?: string;
}
