import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsPositive,
  IsString,
} from 'class-validator';

export class AddMarketSkinDto {
  @IsString()
  skinId: string;

  @IsBoolean()
  inMarket: boolean;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  price: number;
}
