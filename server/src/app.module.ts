import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { SkinsModule } from './skins/skins.module';
import { CasesModule } from './cases/cases.module';
import { AdminModule } from './admin/admin.module';
import { ScheduleModule } from '@nestjs/schedule';
import { UserModule } from './user/user.module';
import { MarketModule } from './market/market.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'arbuzas',
      database: 'cs-skins-database',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule,
    SkinsModule,
    CasesModule,
    AdminModule,
    UserModule,
    MarketModule,
  ],
})
export class AppModule {}
