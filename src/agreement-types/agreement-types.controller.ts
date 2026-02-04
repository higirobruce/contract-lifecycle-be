import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { AgreementTypesService } from './agreement-types.service';
import { CreateAgreementTypeDto } from './dto/create-agreement-type.dto';

@Controller('agreementTypes')
export class AgreementTypesController {
  constructor(private readonly service: AgreementTypesService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreateAgreementTypeDto) {
    return this.service.create(dto);
  }
}
