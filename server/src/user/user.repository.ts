import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common';
import { User } from 'src/auth/user.entity';
import { DataSource, Repository } from 'typeorm';
import { UpdateBalanceDto } from './dto/update-balance.dto';
import { UpdateUsernameDto } from './dto/update-username.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { JwtPayLoad } from 'src/auth/jwt-payload-interface';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { CronJob } from 'cron';
import { SchedulerRegistry } from '@nestjs/schedule';
import { Role } from 'src/auth/roles.enum';

@Injectable()
export class UserRepository extends Repository<User> {
  constructor(
    dataSource: DataSource,
    private jwtService: JwtService,
    private schedulerRegistry: SchedulerRegistry,
  ) {
    super(User, dataSource.createEntityManager());
  }

  async updateBalance(
    user: User,
    updateBalanceDto: UpdateBalanceDto,
  ): Promise<{ newBalance }> {
    const { balance, status } = updateBalanceDto;

    let newBalance: number = balance;

    if (!user) {
      throw new NotFoundException(`user not found`);
    }

    if (status === 'BUY' && user.balance >= balance) {
      newBalance = user.balance -= balance;
      await this.save(user);
    } else {
      throw new PreconditionFailedException(
        'Theres not enough money in your balance',
      );
    }

    return { newBalance };
  }

  async updateProfilePicture(
    user: User,
    file: Express.Multer.File,
  ): Promise<object> {
    if (!file) {
      throw new BadRequestException('no file found');
    }

    if (!user) {
      throw new NotFoundException('user was not found');
    }

    const allowedFileTypes = ['image/jpeg', 'image/png'];

    if (!allowedFileTypes.includes(file.mimetype)) {
      throw new BadRequestException('invalid file type');
    }

    user.image = file.filename;
    await this.save(user);

    return { file: file.filename };
  }

  async updateUsername(
    user: User,
    updateUsernameDto: UpdateUsernameDto,
  ): Promise<{ responseData: object }> {
    const { username, password } = updateUsernameDto;

    if (user.username === username) {
      throw new BadRequestException("You can't use the same username");
    }

    if (user && (await bcrypt.compare(password, user.password))) {
      try {
        user.username = username;
        await this.save(user);

        const payload: JwtPayLoad = {
          username: username,
          role: user.role,
        };

        const accessToken = await this.jwtService.sign(payload);
        const responseData = {
          accessToken,
          message: 'Username was successfully changed',
          username: username,
        };

        return { responseData };
      } catch (err) {
        if (err.code === '23505') {
          throw new ConflictException('Username already exists');
        } else {
          throw new InternalServerErrorException();
        }
      }
    } else {
      throw new BadRequestException('Invalid password');
    }
  }

  async updatePassword(
    user: User,
    updatePaswordDto: UpdatePasswordDto,
  ): Promise<string> {
    const { password, newPassword, confNewPassword } = updatePaswordDto;

    if (user && (await bcrypt.compare(password, user.password))) {
      if (newPassword === confNewPassword) {
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashedPassword;
      } else {
        throw new ConflictException("Confirm password doesn't match");
      }
    } else {
      throw new BadRequestException('Invalid current password');
    }
    await this.save(user);
    return 'Password was successfully changed';
  }

  async unbanUsers(): Promise<void> {
    const query = this.createQueryBuilder('user');

    query.where("user.role = 'banned'");

    const bannedUsers = query.getMany();

    (await bannedUsers).forEach(async (user) => {
      const banTime = +user.bannedTime - Date.now();

      const cronJobs = this.schedulerRegistry.getCronJobs();
      const cronJobsKeys = [...cronJobs.keys()];
      const foundCronJob = cronJobsKeys.find((job) => job === user.id);
      if (banTime > 0) {
        if (foundCronJob) return;
        const job = new CronJob(new Date(Date.now() + banTime), async () => {
          user.role = Role.USER;
          user.bannedTime = '0';
          this.schedulerRegistry.deleteCronJob(user.id);
          await this.save(user);
        });

        this.schedulerRegistry.addCronJob(user.id, job);
        job.start();
      }
      if (banTime < 0 && +user.bannedTime !== 0) {
        user.role = Role.USER;
        user.bannedTime = '0';

        if (foundCronJob) {
          this.schedulerRegistry.deleteCronJob(user.id);
        }
        await this.save(user);
      }
    });
  }
}
