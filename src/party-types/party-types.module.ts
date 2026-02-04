import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PartyType, PartyTypeSchema } from './schemas/party-type.schema';
import { PartyTypesService } from './party-types.service';
import { PartyTypesController } from './party-types.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PartyType.name, schema: PartyTypeSchema },
    ]),
  ],
  controllers: [PartyTypesController],
  providers: [PartyTypesService],
})
export class PartyTypesModule {}
