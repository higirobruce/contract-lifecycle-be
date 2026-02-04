import { Body, Controller, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly service: CompaniesService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreateCompanyDto) {
    const newCompany = await this.service.create(dto);
    return { newCompany };
  }

  //Edit
  @Put(':id')
  @HttpCode(200)
  async update(@Param('id') id: string, @Body() dto: CreateCompanyDto) {
    const updatedCompany = await this.service.update(id, dto);
    return { updatedCompany };
  }
}
