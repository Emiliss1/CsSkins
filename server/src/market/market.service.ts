import { Inject, Injectable } from '@nestjs/common';
import { MarketRepository } from './market.repository';
import { AddMarketSkinDto } from './dto/add-market-skin.dto';
import { Skin } from 'src/skins/skin-entity';
import { User } from 'src/auth/user.entity';
import { MarketSkinDto } from './dto/market-skin.dto';

@Injectable()
export class MarketService {
  constructor(
    @Inject(MarketRepository)
    private marketRepository: MarketRepository,
  ) {}

  async addSkin(addMarketSkinDto: AddMarketSkinDto): Promise<string> {
    return this.marketRepository.addSkin(addMarketSkinDto);
  }

  async getMarketSkins(user: User): Promise<Skin[]> {
    return this.marketRepository.getMarketSkins(user);
  }

  async buyMarketSkin(
    MarketSkinDto: MarketSkinDto,
    user: User,
  ): Promise<string> {
    return this.marketRepository.buyMarketSkin(MarketSkinDto, user);
  }

  async getUserMarketSkins(user: User): Promise<Skin[]> {
    return this.marketRepository.getUserMarketSkins(user);
  }

  async updateSkinPrice(marketSkinDto: MarketSkinDto): Promise<string> {
    return this.marketRepository.updateSkinPrice(marketSkinDto);
  }

  async removeSkin(marketSkinDto: MarketSkinDto): Promise<string> {
    return this.marketRepository.removeSkin(marketSkinDto);
  }
}
