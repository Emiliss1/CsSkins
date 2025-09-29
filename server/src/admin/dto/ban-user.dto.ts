import {
  IsDate,
  IsEnum,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';
import { Role } from 'src/auth/roles.enum';

export class BanUserDto {
  @IsString()
  id: string;

  @IsOptional()
  bannedTime: string;

  @IsEnum(Role)
  role: Role;
}
