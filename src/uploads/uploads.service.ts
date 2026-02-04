import { Injectable } from '@nestjs/common';
import { GridFsService } from './gridfs.service';

@Injectable()
export class UploadsService {
  constructor(private gridFsService: GridFsService) {}

  async upload(file: Express.Multer.File) {
    const result = await this.gridFsService.uploadFile(file);

    console.log('result', result);
    return {
      fieldname: 'file',
      originalname: file.originalname,
      encoding: file.encoding,
      mimetype: file.mimetype,
      filename: result.filename,
      id: result.id,
      size: file.size,
    };
  }

  async getFileStatus(filename: string) {
    const file = await this.gridFsService.findFile(filename);
    if (file) {
      return {
        stats: {
          filename: file.filename,
          length: file.length,
          uploadDate: file.uploadDate,
          contentType: (file as any).contentType,
        },
      };
    }
    return { err: 'File not found' };
  }

  getFileStream(filename: string) {
    return this.gridFsService.getDownloadStream(filename);
  }

  getFileStreamById(id: string) {
    return this.gridFsService.getDownloadStreamById(id);
  }

  async getFileById(id: string) {
    const file = await this.gridFsService.findFileById(id);
    if (file) {
      return {
        id: file._id,
        filename: file.filename,
        length: file.length,
        uploadDate: file.uploadDate,
        contentType: (file as any).contentType,
      };
    }
    return { err: 'File not found' };
  }
}
