import { IsEnum, IsNumber } from 'class-validator';
import { BalanceStatus } from '../../auth/balance.status.enum';

export class UpdateBalanceDto {
  @IsNumber()
  balance: number;

  @IsEnum(BalanceStatus)
  status: BalanceStatus;
}
