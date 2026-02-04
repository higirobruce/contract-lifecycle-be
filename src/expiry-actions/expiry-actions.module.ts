import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  ExpiryAction,
  ExpiryActionSchema,
} from './schemas/expiry-action.schema';
import { ExpiryActionsService } from './expiry-actions.service';
import { ExpiryActionsController } from './expiry-actions.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ExpiryAction.name, schema: ExpiryActionSchema },
    ]),
  ],
  controllers: [ExpiryActionsController],
  providers: [ExpiryActionsService],
})
export class ExpiryActionsModule {}
