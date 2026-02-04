import { Controller, Get, UseGuards } from '@nestjs/common';
import { ContractsService } from './contracts.service';
import { BasicAuthGuard } from '../common/guards/basic-auth.guard';

@Controller('contracts')
@UseGuards(BasicAuthGuard)
export class ContractsController {
  constructor(private readonly service: ContractsService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }
}
