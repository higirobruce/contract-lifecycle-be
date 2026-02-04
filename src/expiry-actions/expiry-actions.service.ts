import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ExpiryAction } from './schemas/expiry-action.schema';
import { CreateExpiryActionDto } from './dto/create-expiry-action.dto';

@Injectable()
export class ExpiryActionsService {
  constructor(
    @InjectModel(ExpiryAction.name)
    private expiryActionModel: Model<ExpiryAction>,
  ) {}

  async findAll() {
    return this.expiryActionModel.find();
  }

  async create(dto: CreateExpiryActionDto) {
    return this.expiryActionModel.create(dto);
  }
}
