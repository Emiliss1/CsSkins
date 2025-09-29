import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Case {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  caseId: string;

  @Column()
  image: string;

  @Column()
  name: string;

  @Column()
  price: number;
}
