import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Res,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { UploadsService } from './uploads.service';

@Controller('uploads')
export class UploadsController {
  constructor(private readonly service: UploadsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new HttpException('No file uploaded', HttpStatus.BAD_REQUEST);
    }
    try {
      return this.service.upload(file);
    } catch (err) {
      throw new HttpException(
        'Upload failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('file/:id')
  async getFileById(@Param('id') id: string) {
    return this.service.getFileById(id);
  }

  @Get('download/:id')
  async downloadFile(
    @Param('id') id: string,
    @Res({ passthrough: true }) res: Response,
  ): Promise<StreamableFile> {
    const fileInfo = await this.service.getFileById(id);
    if ('err' in fileInfo) {
      throw new HttpException('File not found', HttpStatus.NOT_FOUND);
    }

    const stream = this.service.getFileStreamById(id);

    res.set({
      'Content-Type': fileInfo.contentType || 'application/octet-stream',
      'Content-Disposition': `inline; filename="${fileInfo.filename}"`,
      'Content-Length': fileInfo.length,
    });

    return new StreamableFile(stream);
  }

  @Get(':path')
  async getFileStatus(@Param('path') path: string) {
    return this.service.getFileStatus(path);
  }
}
