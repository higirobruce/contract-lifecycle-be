import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  AgreementType,
  AgreementTypeSchema,
} from './schemas/agreement-type.schema';
import { AgreementTypesService } from './agreement-types.service';
import { AgreementTypesController } from './agreement-types.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AgreementType.name, schema: AgreementTypeSchema },
    ]),
  ],
  controllers: [AgreementTypesController],
  providers: [AgreementTypesService],
})
export class AgreementTypesModule {}
