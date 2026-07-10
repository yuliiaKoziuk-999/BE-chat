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

export interface MessageAttributes {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
}

@Table({ tableName: 'messages' })
export class Message extends Model<
  MessageAttributes,
  Partial<MessageAttributes>
> {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  @ForeignKey(() => Chat)
  @Column({ type: DataType.UUID, allowNull: false })
  declare chatId: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false })
  declare senderId: string;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare text: string;

  @BelongsTo(() => Chat)
  declare chat: Chat;

  @BelongsTo(() => User)
  declare sender: User;
}
