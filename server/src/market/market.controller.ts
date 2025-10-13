import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { MarketService } from './market.service';
import { AddMarketSkinDto } from './dto/add-market-skin.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/auth/roles.enum';
import { Skin } from 'src/skins/skin-entity';
import { GetUser } from 'src/auth/get-user.decorator';
import { User } from 'src/auth/user.entity';
import { MarketSkinDto } from './dto/market-skin.dto';

@Controller('market')
export class MarketController {
  constructor(private marketService: MarketService) {}

  @UseGuards(AuthGuard(), RolesGuard)
  @Roles(Role.USER, Role.ADMIN)
  @Patch('/addskin')
  addSkin(@Body() addMarketSkinDto: AddMarketSkinDto): Promise<string> {
    return this.marketService.addSkin(addMarketSkinDto);
  }

  @Get('/marketskins')
  getMarketSkins(@GetUser() user: User): Promise<Skin[]> {
    return this.marketService.getMarketSkins(user);
  }

  @UseGuards(AuthGuard(), RolesGuard)
  @Roles(Role.USER, Role.ADMIN)
  @Patch('/buymarketskin')
  buyMarketSkin(
    @Body() MarketSkinDto: MarketSkinDto,
    @GetUser() user: User,
  ): Promise<string> {
    return this.marketService.buyMarketSkin(MarketSkinDto, user);
  }

  @UseGuards(AuthGuard(), RolesGuard)
  @Roles(Role.USER, Role.ADMIN)
  @Get('usermarketskins')
  userMarketSkins(@GetUser() user: User): Promise<Skin[]> {
    return this.marketService.getUserMarketSkins(user);
  }

  @UseGuards(AuthGuard(), RolesGuard)
  @Roles(Role.USER, Role.ADMIN)
  @Patch('/updateprice')
  updateSkinPrice(@Body() marketSkinDto: MarketSkinDto): Promise<string> {
    return this.marketService.updateSkinPrice(marketSkinDto);
  }

  @UseGuards(AuthGuard(), RolesGuard)
  @Roles(Role.USER, Role.ADMIN)
  @Patch('/removeskin')
  removeSkin(@Body() marketSkinDto: MarketSkinDto): Promise<string> {
    return this.marketService.removeSkin(marketSkinDto);
  }
}
