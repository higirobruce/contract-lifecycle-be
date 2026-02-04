import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

@Schema()
export class PhoneNumber {
  @Prop({ default: '+250' })
  countryCode: string;

  @Prop()
  phone: string;
}

export const PhoneNumberSchema = SchemaFactory.createForClass(PhoneNumber);

@Schema()
export class Permissions {
  @Prop({ default: false })
  canViewFiles: boolean;

  @Prop({ default: false })
  canCreateFiles: boolean;

  @Prop({ default: false })
  canEditFiles: boolean;

  @Prop({ default: false })
  canCreateUsers: boolean;

  @Prop({ default: false })
  canEditUsers: boolean;

  @Prop({ default: false })
  canViewUsers: boolean;

  @Prop({ default: false })
  canCreateMasterData: boolean;

  @Prop({ default: false })
  canEditMasterData: boolean;

  @Prop({ default: false })
  canViewMasterData: boolean;
}

export const PermissionsSchema = SchemaFactory.createForClass(Permissions);

@Schema({ timestamps: true, strict: true, collection: 'users' })
export class User extends Document {
  @Prop()
  lastName: string;

  @Prop({ required: true })
  firstName: string;

  @Prop({ type: PermissionsSchema })
  permissions: Permissions;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  otp: string;

  @Prop()
  password: string;

  @Prop()
  profilePictureUrl: string;

  @Prop({ default: 'active' })
  status: string;

  @Prop({ type: PhoneNumberSchema })
  phoneNumber: PhoneNumber;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Company' }],
  })
  organizations: mongoose.Types.ObjectId[];
}

export const UserSchema = SchemaFactory.createForClass(User);
