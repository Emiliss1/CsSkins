import { IsNotEmpty, IsString } from 'class-validator';

export class DeleteCaseDto {
  @IsNotEmpty()
  @IsString()
  caseId: string;
}
