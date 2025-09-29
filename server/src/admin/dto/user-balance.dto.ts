import {
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsPositive,
  IsString,
} from 'class-validator';

export class UserBalanceDto {
  @IsString()
  id: string;

  @IsNotEmpty()
  @IsPositive()
  @IsNumber()
  balance: number;
}
