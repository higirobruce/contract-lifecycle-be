import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Company } from './schemas/company.schema';
import { CreateCompanyDto } from './dto/create-company.dto';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectModel(Company.name) private companyModel: Model<Company>,
  ) {}

  async findAll() {
    return this.companyModel.find();
  }

  async create(dto: CreateCompanyDto) {
    const number = await this.generateCompanyNumber();
    const comp = new this.companyModel({ ...dto, number });
    return comp.save();
  }

  private async generateCompanyNumber(): Promise<number> {
    const lastDocument = await this.companyModel
      .findOne()
      .sort({ number: -1 });
    let newNumber = 1000;
    if (lastDocument && lastDocument.number) {
      newNumber = lastDocument.number + 500;
    }
    return newNumber;
  }

  async update(id: string, dto: CreateCompanyDto) {
    return this.companyModel.findByIdAndUpdate(id, dto, { new: true });
  }
}
