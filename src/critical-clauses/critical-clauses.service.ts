import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CriticalClause } from './schemas/critical-clause.schema';
import { CreateCriticalClauseDto } from './dto/create-critical-clause.dto';

@Injectable()
export class CriticalClausesService {
  constructor(
    @InjectModel(CriticalClause.name)
    private criticalClauseModel: Model<CriticalClause>,
  ) {}

  async findAll() {
    return this.criticalClauseModel.find();
  }

  async create(dto: CreateCriticalClauseDto) {
    return this.criticalClauseModel.create(dto);
  }
}
