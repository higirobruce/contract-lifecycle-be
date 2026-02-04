import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ExpiryActionsService } from './expiry-actions.service';
import { CreateExpiryActionDto } from './dto/create-expiry-action.dto';

@Controller('expiryActions')
export class ExpiryActionsController {
  constructor(private readonly service: ExpiryActionsService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreateExpiryActionDto) {
    return this.service.create(dto);
  }
}
