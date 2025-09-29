import { Skin } from 'src/skins/skin-entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from './roles.enum';
import { Exclude } from 'class-transformer';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string;

  @Exclude()
  @Column()
  password: string;

  @Column({ default: 20 })
  balance: number;

  @Column({ default: Role.USER })
  role: Role;

  @Column({ type: 'bigint', default: 0 })
  bannedTime: string;

  @Column({ default: '' })
  image: string;

  @OneToMany((_) => Skin, (skin) => skin.user, { eager: true })
  skins: Skin[];
}
