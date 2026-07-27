import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Chat } from './chats.model';
import { User } from './user.model';

@Table({ tableName: 'chat_participants', timestamps: true })
export class ChatParticipant extends Model {
  @ForeignKey(() => Chat)
  @Column({ type: DataType.UUID, primaryKey: true })
  declare chatId: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, primaryKey: true })
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;
}
