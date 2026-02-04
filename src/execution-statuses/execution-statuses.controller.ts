import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ExecutionStatusesService } from './execution-statuses.service';
import { CreateExecutionStatusDto } from './dto/create-execution-status.dto';

@Controller('executionStatuses')
export class ExecutionStatusesController {
  constructor(private readonly service: ExecutionStatusesService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreateExecutionStatusDto) {
    return this.service.create(dto);
  }
}
