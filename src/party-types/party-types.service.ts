import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PartyType } from './schemas/party-type.schema';
import { CreatePartyTypeDto } from './dto/create-party-type.dto';

@Injectable()
export class PartyTypesService {
  constructor(
    @InjectModel(PartyType.name)
    private partyTypeModel: Model<PartyType>,
  ) {}

  async findAll() {
    return this.partyTypeModel.find();
  }

  async create(dto: CreatePartyTypeDto) {
    return this.partyTypeModel.create(dto);
  }
}
