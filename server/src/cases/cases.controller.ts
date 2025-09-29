import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CasesService } from './cases.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/auth/roles.enum';
import { CreateCaseDto } from './dto/create.case.dto';
import { Case } from './case-entity';
import { DeleteCaseDto } from './dto/delete.case.dto';

@Controller('cases')
export class CasesController {
  constructor(private casesService: CasesService) {}

  @UseGuards(AuthGuard(), RolesGuard)
  @Roles(Role.ADMIN)
  @Post()
  createCase(@Body() createCaseDto: CreateCaseDto): Promise<void> {
    return this.casesService.createCase(createCaseDto);
  }

  @Get()
  getCases(): Promise<Case[]> {
    return this.casesService.getCases();
  }

  @UseGuards(AuthGuard(), RolesGuard)
  @Roles(Role.ADMIN)
  @Delete('/:caseId')
  deleteCase(@Param('caseId') caseId: string): Promise<void> {
    return this.casesService.deleteCase(caseId);
  }
}
