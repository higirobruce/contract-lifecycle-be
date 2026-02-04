import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ExecutionStatus } from './schemas/execution-status.schema';
import { CreateExecutionStatusDto } from './dto/create-execution-status.dto';

@Injectable()
export class ExecutionStatusesService {
  constructor(
    @InjectModel(ExecutionStatus.name)
    private executionStatusModel: Model<ExecutionStatus>,
  ) {}

  async findAll() {
    return this.executionStatusModel.find();
  }

  async create(dto: CreateExecutionStatusDto) {
    return this.executionStatusModel.create(dto);
  }
}
