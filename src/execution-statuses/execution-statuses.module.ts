import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  ExecutionStatus,
  ExecutionStatusSchema,
} from './schemas/execution-status.schema';
import { ExecutionStatusesService } from './execution-statuses.service';
import { ExecutionStatusesController } from './execution-statuses.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ExecutionStatus.name, schema: ExecutionStatusSchema },
    ]),
  ],
  controllers: [ExecutionStatusesController],
  providers: [ExecutionStatusesService],
})
export class ExecutionStatusesModule {}
