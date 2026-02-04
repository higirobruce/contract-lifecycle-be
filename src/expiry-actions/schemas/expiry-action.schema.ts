import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class ExpiryAction extends Document {
  @Prop()
  description: string;

  @Prop()
  name: string;
}

export const ExpiryActionSchema =
  SchemaFactory.createForClass(ExpiryAction);
