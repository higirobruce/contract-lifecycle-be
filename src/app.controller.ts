import {
  Controller,
  Get,
  Param,
  Res,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { GridFsService } from './uploads/gridfs.service';

@Controller()
export class AppController {
  constructor(private readonly gridFsService: GridFsService) {}

  @Get('file/:folder/:name')
  async serveFile(
    @Param('folder') folder: string,
    @Param('name') name: string,
    @Res() res: Response,
  ) {
    try {
      const file = await this.gridFsService.findFile(name);
      if (!file) {
        throw new HttpException('File not found!', HttpStatus.NOT_FOUND);
      }

      res.set({
        'x-timestamp': Date.now().toString(),
        'x-sent': 'true',
        'Content-Type': (file as any).contentType || 'application/octet-stream',
      });

      const downloadStream = this.gridFsService.getDownloadStream(name);
      downloadStream.pipe(res);

      downloadStream.on('error', () => {
        throw new HttpException('File not found!', HttpStatus.NOT_FOUND);
      });
    } catch (err) {
      if (err instanceof HttpException) throw err;
      throw new HttpException('File not found!', HttpStatus.NOT_FOUND);
    }
  }
}
