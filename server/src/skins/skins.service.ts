import { Inject, Injectable } from '@nestjs/common';
import { SkinsRepository } from './skins.repository';
import { CreateSkinDto } from './dto/create-skin.dto';
import { Skin } from './skin-entity';
import { User } from 'src/auth/user.entity';
import { UpdateBalanceDto } from 'src/user/dto/update-balance.dto';

@Injectable()
export class SkinsService {
  constructor(
    @Inject(SkinsRepository)
    private skinsRepository: SkinsRepository,
  ) {}

  async createSkin(createSkinDto: CreateSkinDto, user: User): Promise<void> {
    return this.skinsRepository.createSkin(createSkinDto, user);
  }

  async getSkins(user: User): Promise<Skin[]> {
    return this.skinsRepository.getSkins(user);
  }
}
