import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Filing, FilingSchema } from './schemas/filing.schema';
import { FilingsService } from './filings.service';
import { FilingsController } from './filings.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Filing.name, schema: FilingSchema },
    ]),
  ],
  controllers: [FilingsController],
  providers: [FilingsService],
  exports: [MongooseModule],
})
export class FilingsModule {}
