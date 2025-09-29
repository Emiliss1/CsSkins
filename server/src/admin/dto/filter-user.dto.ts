import { IsNotEmpty, IsString } from 'class-validator';
import { Role } from 'src/auth/roles.enum';

export class FilterUserDto {
  @IsNotEmpty()
  @IsString()
  search?: string;
}
