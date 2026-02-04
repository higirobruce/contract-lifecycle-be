import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Response, Request } from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Get()
  async findAll(
    @Headers('organization') organization: string,
    @Headers('viewall') viewAll: string,
  ) {
    if (!organization) {
      throw new HttpException(
        { errorMessage: 'No organization found in the header' },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const users = await this.service.findAll(organization, viewAll);
      return { users };
    } catch (err) {
      return { err };
    }
  }

  @Get('byId/:id')
  async findById(@Param('id') id: string) {
    try {
      const user = await this.service.findById(id);
      return { user };
    } catch (err) {
      return { err };
    }
  }

  @Get('byCompany')
  async findByCompany(@Headers('organization') organization: string) {
    if (!organization) {
      throw new HttpException(
        { errorMessage: 'No organization found in the header' },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const user = await this.service.findByCompany(organization);
      return { user };
    } catch (err) {
      throw new HttpException({ err }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('signup')
  async signup(@Body() dto: CreateUserDto) {
    try {
      const newuser = await this.service.create(dto);
      return { newuser };
    } catch (err) {
      throw new HttpException({ err }, HttpStatus.BAD_REQUEST);
    }
  }

  @Put(':id')
  @HttpCode(201)
  async update(@Param('id') id: string, @Body() updates: any) {
    try {
      const updatedUser = await this.service.update(id, updates);
      return { updatedUser };
    } catch (err) {
      throw new HttpException({ error: err }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Put('recoverPassword/:email')
  @HttpCode(201)
  async recoverPassword(@Param('email') email: string) {
    if (!email) {
      throw new HttpException(
        { errorMessage: 'No email specified' },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const updatedUser = await this.service.recoverPassword(email);
      if (updatedUser) {
        return { updatedUser };
      } else {
        throw new HttpException(
          { errorMessage: 'The provided email does not exist!' },
          HttpStatus.NOT_FOUND,
        );
      }
    } catch (err) {
      if (err instanceof HttpException) throw err;
      throw new HttpException({ error: err }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Put('resetPassword/:id')
  @HttpCode(201)
  async resetPassword(
    @Param('id') id: string,
    @Body() dto: ResetPasswordDto,
  ) {
    if (!id) {
      throw new HttpException(
        { errorMessage: 'No userId specified' },
        HttpStatus.NOT_FOUND,
      );
    }
    if (!dto.token) {
      throw new HttpException(
        { errorMessage: 'No token provided' },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const updatedUser = await this.service.resetPassword(
        id,
        dto.token,
        dto.newPassword,
      );
      if (updatedUser) {
        return { updatedUser };
      } else {
        throw new HttpException(
          { errorMessage: 'Invalid token' },
          HttpStatus.UNAUTHORIZED,
        );
      }
    } catch (err) {
      if (err instanceof HttpException) throw err;
      throw new HttpException({ error: err }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  @HttpCode(201)
  async delete(
    @Param('id') id: string,
    @Headers('organization') organization: string,
  ) {
    if (!organization) {
      throw new HttpException(
        { errorMessage: 'No organization found in the header' },
        HttpStatus.NOT_FOUND,
      );
    }
    if (!id) {
      throw new HttpException(
        { errorMessage: 'No userId specified' },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const deletedUser = await this.service.delete(id);
      return { deletedUser };
    } catch (err) {
      throw new HttpException({ error: err }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('login')
  async login(
    @Query('email') email: string,
    @Query('password') password: string,
    @Query('tenantId') tenantId: string,
  ) {
    try {
      const user = await this.service.login(email, password);
      if (user) {
        return user;
      } else {
        throw new HttpException(
          { error: true, message: 'Invalid credentials' },
          HttpStatus.UNAUTHORIZED,
        );
      }
    } catch (err) {
      if (err instanceof HttpException) throw err;
      throw new HttpException({ err }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('otp/:id')
  async generateOtp(@Param('id') id: string) {
    const user = await this.service.generateNewOtp(id);
    return { user };
  }

  @Get('verify-otp')
  async verifyOtp(@Query('id') id: string, @Query('otp') otp: string) {
    try {
      return this.service.verifyOtp(id, otp);
    } catch (err) {
      return { err };
    }
  }

  @Get('login/google')
  @UseGuards(AuthGuard('google'))
  async googleLogin() {
    // Passport handles redirect
  }

  @Get('oauth2/redirect/google')
  @UseGuards(AuthGuard('google'))
  async googleRedirect(@Res() res: Response) {
    res.redirect('/');
  }

  @Get('auth/google/callback')
  @UseGuards(AuthGuard('google'))
  async googleCallback(@Req() req: Request) {
    return 'Welcome back!';
  }

  @Get('logout')
  async logout(@Req() req: Request, @Res() res: Response) {
    (req as any).logout(function (err: any) {
      if (err) {
        return res.status(500).send({ error: err });
      }
      res.redirect('/auth/login');
    });
  }
}
