import {
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common';
import { User } from 'src/auth/user.entity';
import { DataSource, Repository } from 'typeorm';
import { FilterUserDto } from './dto/filter-user.dto';
import { UserBalanceDto } from './dto/user-balance.dto';
import { BanUserDto } from './dto/ban-user.dto';
import { Role } from 'src/auth/roles.enum';
import { Cron, CronExpression, SchedulerRegistry } from '@nestjs/schedule';
import { CronJob } from 'cron';

@Injectable()
export class AdminRepository extends Repository<User> {
  constructor(
    private dataSource: DataSource,
    private schedulerRegistry: SchedulerRegistry,
  ) {
    super(User, dataSource.createEntityManager());
  }

  async findUser(filterUserDto: FilterUserDto): Promise<User[]> {
    const { search } = filterUserDto;
    const query = this.createQueryBuilder('user');

    query.andWhere('LOWER(user.username) Like LOWER(:search)', {
      search: `%${search}%`,
    });

    const users = query.getMany();
    return users;
  }

  async updateUserBalance(userBalanceDto: UserBalanceDto): Promise<string> {
    const { id, balance } = userBalanceDto;

    const found = await this.findOne({ where: { id } });

    if (!found) throw new NotFoundException(`user was not found`);

    found.balance = balance;

    await this.save(found);

    return `user's (${found.username}) balance was updated`;
  }

  async banUser(user: User, banUserDto: BanUserDto): Promise<string> {
    const { id, role, bannedTime } = banUserDto;
    // console.log('useris', user);

    const found = await this.findOne({ where: { id } });

    const cronJobs = this.schedulerRegistry.getCronJobs();
    const cronJobKeys = [...cronJobs.keys()];

    if (!found) throw new NotFoundException(`user was not found`);

    if (role === 'user') {
      found.role = Role.BANNED;
      found.bannedTime = bannedTime;

      const foundCronJob = cronJobKeys.find((job) => job === found.id);

      const banTime = +bannedTime - Date.now();

      if (foundCronJob) {
        this.schedulerRegistry.deleteCronJob(found.id);
      }

      const job = new CronJob(new Date(Date.now() + banTime), async () => {
        found.role = Role.USER;
        found.bannedTime = '0';
        this.schedulerRegistry.deleteCronJob(found.id);
        await this.save(found);
      });

      this.schedulerRegistry.addCronJob(found.id, job);
      job.start();

      await this.save(found);
      return `You successfully banned user (${found.username})`;
    }
    if (role === 'banned') {
      found.role = Role.USER;
      found.bannedTime = '0';

      const foundCronJob = cronJobKeys.find((job) => job === found.id);

      if (foundCronJob) {
        this.schedulerRegistry.deleteCronJob(found.id);
      }

      await this.save(found);
      return `You successfully unbanned user (${found.username})`;
    }
    if (!user) {
      throw new NotFoundException(`user was not found`);
    }
    if (id === user.id) {
      throw new PreconditionFailedException("You can't ban yourself");
    }
    if (role === 'admin') {
      throw new PreconditionFailedException("you can't ban an administrator");
    }

    return 'User has been banned';
  }

  async unbanUser(user: User): Promise<string> {
    //checks if user is banned and unbans them when their ban time is over
    if (!user) {
      throw new NotFoundException('user not found');
    }

    if (user.role === 'banned' && +user.bannedTime > 0) {
      const banTime = +user.bannedTime - Date.now();
      if (banTime > 0) {
        const cronJobs = this.schedulerRegistry.getCronJobs();
        const cronJobsKeys = [...cronJobs.keys()]; //cron job names array
        const foundCronJob = cronJobsKeys.find((job) => job === user.id); //cron job name of user that tries to log in

        if (foundCronJob) return user.bannedTime;
        const job = new CronJob(
          new Date(Date.now() + banTime * 1000),
          async () => {
            user.role = Role.USER;
            user.bannedTime = '0';
            this.schedulerRegistry.deleteCronJob(user.id);
            await this.save(user);
          },
        );

        this.schedulerRegistry.addCronJob(user.id, job);
        job.start();
        return user.bannedTime;
      } else {
        user.role = Role.USER;
        user.bannedTime = '0';
        await this.save(user);
      }
    }
    return 'permanently banned';
  }
}
