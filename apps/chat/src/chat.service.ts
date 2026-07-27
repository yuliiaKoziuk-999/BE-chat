import { ChatParticipant } from '@app/common/models/chat-participant.model';
import { Chat } from '@app/common/models/chats.model';
import { Message } from '@app/common/models/messages.model';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { TypeOfChats } from './types/chat.types';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Chat) private chatModel: typeof Chat,
    @InjectModel(Message) private messageModel: typeof Message,
    @InjectModel(ChatParticipant)
    private participantModel: typeof ChatParticipant,
  ) {}

  async createChat(userIds: string[], title: string | null) {
    if (!userIds || userIds.length < 2) {
      throw new BadRequestException('A chat must have at least 2 participants');
    }

    const chatType =
      userIds.length > 2 ? TypeOfChats.GROUP : TypeOfChats.PRIVATE;

    let finalTitle = title;
    if (chatType === TypeOfChats.GROUP && !finalTitle) {
      finalTitle = `Group Chat ${new Date().toLocaleDateString()}`;
    } else if (chatType === TypeOfChats.PRIVATE) {
      finalTitle = null;
    }
    const chat = await this.chatModel.create({
      type: chatType,
      title: finalTitle,
    });

    const participants = userIds.map((userId) => ({
      chatId: chat.id,
      userId,
    }));

    await this.participantModel.bulkCreate(participants);
    return chat;
  }

  async getUserChats(userId: string) {
    return await this.chatModel.findAll({
      include: [
        {
          model: ChatParticipant,
          where: { userId },
          attributes: [],
        },
      ],
    });
  }

  async saveMessages(chatId: string, senderId: string, text: string) {
    const isParticipant = await this.participantModel.findOne({
      where: { chatId, userId: senderId },
    });

    if (!isParticipant) {
      throw new BadRequestException('You are not a member of this chat');
    }

    return await this.messageModel.create({
      chatId,
      senderId,
      text,
    });
  }

  async getRecentMessages(chatId: string, limit: number = 50) {
    return await this.messageModel.findAll({
      where: { chatId },
      order: [['createdAt', 'ASC']],
      limit: Number(limit),
    });
  }
}
