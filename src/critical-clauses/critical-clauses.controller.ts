import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { CriticalClausesService } from './critical-clauses.service';
import { CreateCriticalClauseDto } from './dto/create-critical-clause.dto';

@Controller('criticalClauses')
export class CriticalClausesController {
  constructor(private readonly service: CriticalClausesService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreateCriticalClauseDto) {
    return this.service.create(dto);
  }
}
