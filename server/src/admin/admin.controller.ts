import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { FilterUserDto } from './dto/filter-user.dto';
import { User } from 'src/auth/user.entity';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/auth/roles.enum';
import { UserBalanceDto } from './dto/user-balance.dto';
import { BanUserDto } from './dto/ban-user.dto';
import { GetUser } from 'src/auth/get-user.decorator';

@UseGuards(AuthGuard(), RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get()
  findUser(@Query() filterUserDto: FilterUserDto): Promise<User[]> {
    return this.adminService.findUser(filterUserDto);
  }

  @Post('/updatebalance')
  updateUserBalance(@Body() userBalanceDto: UserBalanceDto): Promise<string> {
    return this.adminService.updateUserBalance(userBalanceDto);
  }

  @Post('/ban')
  banUser(
    @GetUser() user: User,
    @Body() banUserDto: BanUserDto,
  ): Promise<string> {
    return this.adminService.banUser(user, banUserDto);
  }

  @Roles(Role.BANNED, Role.USER, Role.ADMIN)
  @Get('/unban')
  unbanUser(@GetUser() user: User): Promise<string> {
    return this.adminService.unbanUser(user);
  }
}
