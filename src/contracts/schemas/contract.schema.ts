import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Contract extends Document {}

export const ContractSchema = SchemaFactory.createForClass(Contract);
