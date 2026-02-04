import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class PartyType extends Document {
  @Prop()
  description: string;

  @Prop()
  name: string;
}

export const PartyTypeSchema = SchemaFactory.createForClass(PartyType);
