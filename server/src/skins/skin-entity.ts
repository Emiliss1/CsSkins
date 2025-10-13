import { Exclude } from 'class-transformer';
import { User } from 'src/auth/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Skin {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  image: string;

  @Column()
  color: string;

  @Column()
  rarity: string;

  @Column({ default: 0 })
  price: number;

  @Column({ default: false })
  inMarket: boolean;

  @ManyToOne((_) => User, (user) => user.skins, { eager: false })
  // @Exclude({ toPlainOnly: true })
  user: User;

  @Column()
  userId: string;
}
