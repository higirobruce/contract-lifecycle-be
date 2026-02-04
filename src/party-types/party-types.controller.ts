import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { PartyTypesService } from './party-types.service';
import { CreatePartyTypeDto } from './dto/create-party-type.dto';

@Controller('partyTypes')
export class PartyTypesController {
  constructor(private readonly service: PartyTypesService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreatePartyTypeDto) {
    return this.service.create(dto);
  }
}
