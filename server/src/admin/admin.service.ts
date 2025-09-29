import { Inject, Injectable } from '@nestjs/common';
import { FilterUserDto } from './dto/filter-user.dto';
import { User } from 'src/auth/user.entity';
import { AdminRepository } from './admin.repository';
import { UserBalanceDto } from './dto/user-balance.dto';
import { BanUserDto } from './dto/ban-user.dto';

@Injectable()
export class AdminService {
  constructor(
    @Inject(AdminRepository) private adminRepository: AdminRepository,
  ) {}

  async findUser(filterUserDto: FilterUserDto): Promise<User[]> {
    return this.adminRepository.findUser(filterUserDto);
  }

  async updateUserBalance(userBalanceDto: UserBalanceDto): Promise<string> {
    return this.adminRepository.updateUserBalance(userBalanceDto);
  }

  async banUser(user: User, banUserDto: BanUserDto): Promise<string> {
    return this.adminRepository.banUser(user, banUserDto);
  }

  async unbanUser(user: User): Promise<string> {
    return this.adminRepository.unbanUser(user);
  }
}
