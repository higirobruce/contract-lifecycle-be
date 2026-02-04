import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AgreementType } from './schemas/agreement-type.schema';
import { CreateAgreementTypeDto } from './dto/create-agreement-type.dto';

@Injectable()
export class AgreementTypesService {
  constructor(
    @InjectModel(AgreementType.name)
    private agreementTypeModel: Model<AgreementType>,
  ) {}

  async findAll() {
    return this.agreementTypeModel.find();
  }

  async create(dto: CreateAgreementTypeDto) {
    return this.agreementTypeModel.create(dto);
  }
}
