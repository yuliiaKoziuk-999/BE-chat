import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
  BelongsToMany,
} from 'sequelize-typescript';
import { Message } from './messages.model';
import { User } from './user.model';
import { ChatParticipant } from './chat-participant.model';

export interface ChatAttributes {
  id: string;
  title: string | null;
  type: 'private' | 'group';
}

@Table({ tableName: 'chats' })
export class Chat extends Model<ChatAttributes, Partial<ChatAttributes>> {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare title: string | null;

  @Column({ type: DataType.ENUM('private', 'group'), defaultValue: 'private' })
  declare type: 'private' | 'group';

  @HasMany(() => Message)
  declare messages: Message[];

  @BelongsToMany(() => User, () => ChatParticipant)
  declare users: User[];

  @BelongsToMany(() => User, () => ChatParticipant)
  declare participants: User[];

  @HasMany(() => ChatParticipant)
  declare chatParticipants: ChatParticipant[];
}
