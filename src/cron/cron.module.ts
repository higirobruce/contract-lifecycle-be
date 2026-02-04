import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Filing, FilingSchema } from '../filings/schemas/filing.schema';
import { CronService } from './cron.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Filing.name, schema: FilingSchema },
    ]),
  ],
  providers: [CronService],
})
export class CronModule {}
