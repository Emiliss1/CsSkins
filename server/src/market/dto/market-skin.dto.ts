import {
  IsNumber,
  IsNumberString,
  IsOptional,
  IsPositive,
  IsString,
  isString,
} from 'class-validator';

export class MarketSkinDto {
  @IsString()
  id: string;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  price: number;
}
