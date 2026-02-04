import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

@Schema({ timestamps: true, strict: true })
export class CollaboratorComment {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'users' })
  collaborator: mongoose.Types.ObjectId;

  @Prop()
  comment: string;
}

export const CollaboratorCommentSchema =
  SchemaFactory.createForClass(CollaboratorComment);

@Schema()
export class Filing extends Document {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'ExpiryAction' })
  actionOnExpiry: mongoose.Types.ObjectId;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'AgreementType' })
  agreementType: mongoose.Types.ObjectId;

  @Prop()
  comments: string;

  @Prop()
  contractCommencement: Date;

  @Prop()
  contractExpiration: Date;

  @Prop()
  contractValue: number;

  @Prop({ type: [mongoose.Schema.Types.Mixed] })
  criticalClauses: any[];

  @Prop({ required: true, unique: true })
  number: number;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'PartyType' })
  partyType: mongoose.Types.ObjectId;

  @Prop()
  renewalTerms: string;

  @Prop()
  docId: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'ExecutionStatus' })
  statusOfExecution: mongoose.Types.ObjectId;

  @Prop({ required: true, unique: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    required: true,
  })
  owner: mongoose.Types.ObjectId;

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'users' }] })
  collaborators: mongoose.Types.ObjectId[];

  @Prop({ type: [CollaboratorCommentSchema] })
  collaboratorComments: CollaboratorComment[];

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Company' })
  organization: mongoose.Types.ObjectId;
}

export const FilingSchema = SchemaFactory.createForClass(Filing);
