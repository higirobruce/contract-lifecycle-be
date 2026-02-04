import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class CriticalClause extends Document {
  @Prop()
  description: string;

  @Prop()
  name: string;
}

export const CriticalClauseSchema =
  SchemaFactory.createForClass(CriticalClause);
