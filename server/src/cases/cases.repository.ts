import { DataSource, Repository } from 'typeorm';
import { Case } from './case-entity';
import { CreateCaseDto } from './dto/create.case.dto';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DeleteCaseDto } from './dto/delete.case.dto';

@Injectable()
export class CasesRepository extends Repository<Case> {
  constructor(dataSource: DataSource) {
    super(Case, dataSource.createEntityManager());
  }

  async createCase(createCaseDto: CreateCaseDto): Promise<void> {
    const { caseId, image, name, price } = createCaseDto;

    const caseData = this.create({
      caseId,
      image,
      name,
      price,
    });

    try {
      await this.save(caseData);
    } catch (err) {
      console.log(err.code);
      if (err.code === '23505') {
        throw new ConflictException('this case was already added');
      }
    }
  }

  async getCases(): Promise<Case[]> {
    const query = this.createQueryBuilder('case');

    const cases = await query.getMany();

    return cases;
  }

  async deleteCase(caseId: string): Promise<void> {
    const result = await this.delete({ caseId });

    if (!result.affected)
      throw new NotFoundException(`case with id (${caseId}) not found`);
  }
}
