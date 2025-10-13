import { Module } from '@nestjs/common';
import { MarketController } from './market.controller';
import { MarketService } from './market.service';
import { MarketRepository } from './market.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Skin } from 'src/skins/skin-entity';
import { AuthModule } from 'src/auth/auth.module';
import { UserRepository } from 'src/user/user.repository';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([Skin]), AuthModule],
  controllers: [MarketController],
  providers: [MarketService, MarketRepository, UserRepository, JwtService],
})
export class MarketModule {}
