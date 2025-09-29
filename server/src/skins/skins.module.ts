import { Module } from '@nestjs/common';
import { SkinsController } from './skins.controller';
import { SkinsService } from './skins.service';
import { SkinsRepository } from './skins.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Skin } from './skin-entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Skin]), AuthModule],
  controllers: [SkinsController],
  providers: [SkinsService, SkinsRepository],
})
export class SkinsModule {}
