import { Inject, Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { User } from 'src/auth/user.entity';
import { UpdateBalanceDto } from './dto/update-balance.dto';
import { UpdateUsernameDto } from './dto/update-username.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Injectable()
export class UserService {
  constructor(
    @Inject(UserRepository)
    private userRepository: UserRepository,
  ) {}

  async updatebalance(
    user: User,
    updateBalanceDto: UpdateBalanceDto,
  ): Promise<{ newBalance }> {
    return this.userRepository.updateBalance(user, updateBalanceDto);
  }

  async updateProfilePicture(
    user: User,
    file: Express.Multer.File,
  ): Promise<object> {
    return this.userRepository.updateProfilePicture(user, file);
  }

  async updateUsername(
    user: User,
    updateUsernameDto: UpdateUsernameDto,
  ): Promise<{ responseData: object }> {
    return this.userRepository.updateUsername(user, updateUsernameDto);
  }

  async updatePassword(
    user: User,
    updatePasswordDto: UpdatePasswordDto,
  ): Promise<string> {
    return this.userRepository.updatePassword(user, updatePasswordDto);
  }

  async unbanUsers(): Promise<void> {
    return this.userRepository.unbanUsers();
  }
}
