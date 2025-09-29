import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { SkinsService } from './skins.service';
import { CreateSkinDto } from './dto/create-skin.dto';
import { AuthGuard } from '@nestjs/passport';
import { Skin } from './skin-entity';
import { GetUser } from 'src/auth/get-user.decorator';
import { User } from 'src/auth/user.entity';
import { UpdateBalanceDto } from 'src/user/dto/update-balance.dto';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/auth/roles.enum';

@Controller('skins')
@UseGuards(AuthGuard(), RolesGuard)
@Roles(Role.USER, Role.ADMIN)
export class SkinsController {
  constructor(private skinsService: SkinsService) {}

  @Post()
  createSkin(
    @Body() createSkinDto: CreateSkinDto,
    @GetUser() user: User,
  ): Promise<void> {
    return this.skinsService.createSkin(createSkinDto, user);
  }

  @Get()
  getSkins(@GetUser() user: User): Promise<Skin[]> {
    return this.skinsService.getSkins(user);
  }
}
