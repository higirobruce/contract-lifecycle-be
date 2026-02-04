import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class ExecutionStatus extends Document {
  @Prop()
  description: string;

  @Prop()
  name: string;
}

export const ExecutionStatusSchema =
  SchemaFactory.createForClass(ExecutionStatus);
