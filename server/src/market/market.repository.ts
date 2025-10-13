import { User } from 'src/auth/user.entity';
import { Any, DataSource, Repository } from 'typeorm';
import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Skin } from 'src/skins/skin-entity';
import { AddMarketSkinDto } from './dto/add-market-skin.dto';
import { MarketSkinDto } from './dto/market-skin.dto';
import { UserRepository } from 'src/user/user.repository';

@Injectable()
export class MarketRepository extends Repository<Skin> {
  constructor(
    private dataSource: DataSource,
    private userRepository: UserRepository,
  ) {
    super(Skin, dataSource.createEntityManager());
  }

  async addSkin(addMarketSkinDto: AddMarketSkinDto): Promise<string> {
    const { skinId: id, inMarket, price } = addMarketSkinDto;

    const foundSkin = await this.findOne({ where: { id } });

    if (!foundSkin) {
      throw new NotFoundException('skin not found');
    }

    if (!foundSkin.inMarket) {
      foundSkin.inMarket = inMarket;
    }

    foundSkin.price = price;

    await this.save(foundSkin);

    return `${foundSkin.name} was added to the market`;
  }

  async getMarketSkins(user: User): Promise<Skin[]> {
    const query = this.createQueryBuilder('skin').leftJoinAndSelect(
      'skin.user',
      'user',
    );

    query.where({ inMarket: true });

    const foundSkins = await query.getMany();

    // console.log(foundSkins);

    return foundSkins;
  }

  async buyMarketSkin(
    MarketSkinDto: MarketSkinDto,
    user: User,
  ): Promise<string> {
    const { id } = MarketSkinDto;

    const foundSkin = await this.findOne({ where: { id } });

    if (!foundSkin || !user) {
      throw new NotFoundException('skin of user was not found');
    }

    if (user.balance >= foundSkin.price) {
      user.balance -= foundSkin.price;

      const foundUser = await this.userRepository.findOne({
        where: { id: foundSkin.userId },
      });

      if (!foundUser) {
        throw new NotFoundException('user was not found');
      }

      foundUser.balance += foundSkin.price;

      foundSkin.user = user;
      foundSkin.userId = user.id;
      foundSkin.inMarket = false;
      foundSkin.price = 0;

      await this.userRepository.save(foundUser);
      await this.userRepository.save(user);
      await this.save(foundSkin);

      return `You successfully bought ${foundSkin.name}`;
    } else {
      throw new BadRequestException(
        "You don't have enough money to buy this skin",
      );
    }
  }

  async getUserMarketSkins(user: User): Promise<Skin[]> {
    const query = this.createQueryBuilder('skin');

    if (!user) {
      throw new NotFoundException('User was not found');
    }

    query.where({ user, inMarket: true });

    const foundSkins = await query.getMany();

    return foundSkins;
  }

  async updateSkinPrice(marketSkinDto: MarketSkinDto): Promise<string> {
    const { id, price } = marketSkinDto;

    const foundSkin = await this.findOne({ where: { id } });

    if (!foundSkin) {
      throw new NotFoundException('skin was not found');
    }

    foundSkin.price = price;

    await this.save(foundSkin);

    return "Skin's price was successfully changed";
  }

  async removeSkin(marketSkinDto: MarketSkinDto): Promise<string> {
    const { id } = marketSkinDto;

    const foundSkin = await this.findOne({ where: { id } });

    if (!foundSkin) {
      throw new NotFoundException('Skin was not found');
    }

    foundSkin.price = 0;
    foundSkin.inMarket = false;

    await this.save(foundSkin);

    return 'you successfully removed skin from market';
  }
}
