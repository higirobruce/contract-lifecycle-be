import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as jwt from 'jsonwebtoken';
import { User } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { EmailService } from '../common/email/email.service';
import {
  hashPassword,
  validPassword,
  generateOTP,
  getSalt,
} from '../common/utils/password.util';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel('users') private userModel: Model<User>,
    private emailService: EmailService,
  ) {}

  async findAll(organization: string, viewAll: string) {
    let query = {};
    if (viewAll !== 'true') query = { organizations: organization };
    return this.userModel.find(query).populate('organizations');
  }

  async findById(id: string) {
    return this.userModel.findOne({ _id: id }).populate('organizations');
  }

  async findByCompany(organization: string) {
    return this.userModel
      .find({ organizations: organization })
      .populate('organizations');
  }

  async create(dto: CreateUserDto) {
    const user = new this.userModel({
      ...dto,
      password: dto.password ? hashPassword(dto.password) : '',
    });
    const newUser = await user.save();

    const token = jwt.sign(
      {
        email: newUser.email,
        surname: newUser.firstName,
      },
      '968d8b95-72cd-4470-b13e-1017138d32cf',
      { expiresIn: '1h' },
    );

    // Email sending is commented out in original
    // if (newUser) {
    //   await this.emailService.send(
    //     'from',
    //     newUser.email,
    //     'New account',
    //     JSON.stringify({ user: newUser, token }),
    //     'html',
    //     'newUserAccount',
    //   );
    // }

    return newUser;
  }

  async update(id: string, updates: any) {
    return this.userModel.findByIdAndUpdate(id, updates, { new: true });
  }

  async recoverPassword(email: string) {
    const updatedUser = await this.userModel.findOne({ email });

    if (!updatedUser) {
      return null;
    }

    const token = jwt.sign(
      {
        email: updatedUser.email,
        surname: updatedUser.firstName,
      },
      '968d8b95-72cd-4470-b13e-1017138d32cf',
      { expiresIn: '1h' },
    );

    await this.emailService.send(
      'from',
      updatedUser.email,
      'Password recovery Instructions',
      JSON.stringify({ user: updatedUser, token }),
      'html',
      'passwordRecover',
    );

    return updatedUser;
  }

  async resetPassword(id: string, token: string, newPassword: string) {
    const salt = getSalt();
    const validToken = jwt.verify(token, salt);

    if (validToken) {
      const hashedPassword = hashPassword(newPassword);
      return this.userModel.findByIdAndUpdate(
        id,
        { $set: { password: hashedPassword } },
        { new: true },
      );
    }

    return null;
  }

  async delete(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email });
    if (!user) return null;
    
    const valid = validPassword(password, user.password);
    if (!valid) return null;
    
    const otp = generateOTP();
    const userWithOtp = await this.userModel
      .findByIdAndUpdate(user._id, { $set: { otp } }, { new: true })
      .populate('organizations');

    // Email sending is commented out in original
    // await this.emailService.send(
    //   'from',
    //   userWithOtp?.email,
    //   'Your DApproval OTP',
    //   JSON.stringify(userWithOtp),
    //   'html',
    //   'otp',
    // );

    return userWithOtp;
  }

  async generateNewOtp(id: string) {
    const otp = generateOTP();
    return this.userModel.findByIdAndUpdate(
      id,
      { $set: { otp } },
      { new: true },
    );
  }

  async verifyOtp(id: string, otp: string) {
    const user = await this.userModel.findById({ _id: id });
    if (!user) return { error: true, message: 'User not found' };

    const valid = user.otp === otp;
    if (valid) {
      return this.userModel.findByIdAndUpdate(
        id,
        { $set: { otp: '' } },
        { new: true },
      );
    }

    return { error: true, message: 'Invalid OTP' };
  }
}
