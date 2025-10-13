import { Repository, DataSource } from 'typeorm';
import { CreateSkinDto } from './dto/create-skin.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Skin } from './skin-entity';
import { User } from 'src/auth/user.entity';
import { UpdateBalanceDto } from 'src/user/dto/update-balance.dto';

@Injectable()
export class SkinsRepository extends Repository<Skin> {
  constructor(dataSource: DataSource) {
    super(Skin, dataSource.createEntityManager());
  }

  async createSkin(createSkinDto: CreateSkinDto, user: User): Promise<void> {
    const { name, image, color, rarity } = createSkinDto;

    const skin = this.create({
      name,
      image,
      color,
      rarity,
      user,
      userId: user.id,
    });

    await this.save(skin);
  }

  async getSkins(user: User): Promise<Skin[]> {
    const query = this.createQueryBuilder('skin');

    query.where({ user, inMarket: false });

    const tasks = await query.getMany();

    return tasks;
  }
}
