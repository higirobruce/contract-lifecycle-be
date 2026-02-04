import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  CriticalClause,
  CriticalClauseSchema,
} from './schemas/critical-clause.schema';
import { CriticalClausesService } from './critical-clauses.service';
import { CriticalClausesController } from './critical-clauses.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CriticalClause.name, schema: CriticalClauseSchema },
    ]),
  ],
  controllers: [CriticalClausesController],
  providers: [CriticalClausesService],
})
export class CriticalClausesModule {}
