import {
  Body,
  Controller,
  FileTypeValidator,
  Get,
  MaxFileSizeValidator,
  ParseFilePipe,
  Patch,
  Post,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles.guard';
import { Role } from 'src/auth/roles.enum';
import { Roles } from 'src/auth/roles.decorator';
import { GetUser } from 'src/auth/get-user.decorator';
import { User } from 'src/auth/user.entity';
import { UpdateBalanceDto } from './dto/update-balance.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { UpdateUsernameDto } from './dto/update-username.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@UseGuards(AuthGuard(), RolesGuard)
@Roles(Role.USER, Role.ADMIN)
@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Roles(Role.BANNED, Role.USER, Role.ADMIN)
  @Get('/profile')
  getProfile(@GetUser() user: User) {
    return {
      username: user.username,
      balance: user.balance,
      role: user.role,
      image: user.image,
    };
  }

  @Patch('/balance')
  updateBalance(
    @GetUser() user: User,
    @Body() updateBalanceDto: UpdateBalanceDto,
  ): Promise<{ newBalance }> {
    return this.userService.updatebalance(user, updateBalanceDto);
  }

  @Post('/picture')
  @UseInterceptors(FileInterceptor('file'))
  updateProfilePicture(
    @GetUser() user: User,
    @UploadedFile()
    file: Express.Multer.File,
  ): Promise<object> {
    return this.userService.updateProfilePicture(user, file);
  }

  @Patch('/username')
  updateUsername(
    @GetUser() user: User,
    @Body() updateUsernameDto: UpdateUsernameDto,
  ): Promise<{ responseData: object }> {
    return this.userService.updateUsername(user, updateUsernameDto);
  }

  @Patch('/password')
  updatePassword(
    @GetUser() user: User,
    @Body() updatePasswordDto: UpdatePasswordDto,
  ): Promise<string> {
    return this.userService.updatePassword(user, updatePasswordDto);
  }

  @Get('/unbanusers')
  unbanUsers(): Promise<void> {
    return this.userService.unbanUsers();
  }
}
