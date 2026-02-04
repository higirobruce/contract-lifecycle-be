import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Contract } from './schemas/contract.schema';

@Injectable()
export class ContractsService {
  constructor(
    @InjectModel(Contract.name) private contractModel: Model<Contract>,
  ) {}

  async findAll() {
    return this.contractModel.find();
  }

  async generateContractNumber(): Promise<number> {
    const lastDocument = await this.contractModel
      .findOne()
      .sort({ number: -1 });
    let newNumber = 2000000000;
    if (lastDocument && (lastDocument as any).number) {
      newNumber = (lastDocument as any).number + 1;
    }
    return newNumber;
  }
}
