import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class AgreementType extends Document {
  @Prop()
  description: string;

  @Prop()
  name: string;
}

export const AgreementTypeSchema =
  SchemaFactory.createForClass(AgreementType);
