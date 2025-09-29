import { Inject, Injectable } from '@nestjs/common';
import { CasesRepository } from './cases.repository';
import { CreateCaseDto } from './dto/create.case.dto';
import { Case } from './case-entity';
import { DeleteCaseDto } from './dto/delete.case.dto';

@Injectable()
export class CasesService {
  constructor(
    @Inject(CasesRepository)
    private casesRepository: CasesRepository,
  ) {}

  async createCase(createCaseDto: CreateCaseDto): Promise<void> {
    return this.casesRepository.createCase(createCaseDto);
  }

  async getCases(): Promise<Case[]> {
    return this.casesRepository.getCases();
  }

  async deleteCase(caseId: string): Promise<void> {
    return this.casesRepository.deleteCase(caseId);
  }
}
