import { Exclude } from 'class-transformer';
import { User } from 'src/auth/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class MarketSkin {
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

  @Column()
  price: number;

  // @ManyToOne((_) => User, (user) => user.marketSkins, { eager: false })
  // @Exclude({ toPlainOnly: true })
  // user: User;
}
