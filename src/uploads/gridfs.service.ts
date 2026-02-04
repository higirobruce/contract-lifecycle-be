import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { GridFSBucket, ObjectId } from 'mongodb';
import { Readable } from 'stream';

@Injectable()
export class GridFsService implements OnModuleInit {
  private bucket: GridFSBucket;

  constructor(@InjectConnection() private connection: Connection) {}

  onModuleInit() {
    const db = this.connection.db;
    if (db) {
      this.bucket = new GridFSBucket(db, { bucketName: 'uploads' });
    }
  }

  private ensureBucket() {
    if (!this.bucket) {
      const db = this.connection.db;
      if (db) {
        this.bucket = new GridFSBucket(db, { bucketName: 'uploads' });
      }
    }
  }

  async uploadFile(
    file: Express.Multer.File,
  ): Promise<{ id: ObjectId; filename: string }> {
    this.ensureBucket();
    const nameSplits = file.originalname.split('.');
    const name = nameSplits.slice(0, -1).join('.');
    const extension = nameSplits[nameSplits.length - 1];
    const filename = name + Date.now() + '.' + extension;

    return new Promise((resolve, reject) => {
      const readableStream = new Readable();
      readableStream.push(file.buffer);
      readableStream.push(null);

      const uploadStream = this.bucket.openUploadStream(filename, {
        metadata: { contentType: file.mimetype },
      });

      readableStream.pipe(uploadStream);

      uploadStream.on('finish', () => {
        resolve({ id: uploadStream.id as ObjectId, filename });
      });

      uploadStream.on('error', (err) => {
        reject(err);
      });
    });
  }

  async findFile(filename: string) {
    this.ensureBucket();
    const files = await this.bucket.find({ filename }).toArray();
    if (files.length === 0) return null;
    return files[0];
  }

  async findFileById(id: string) {
    this.ensureBucket();
    const files = await this.bucket.find({ _id: new ObjectId(id) }).toArray();
    if (files.length === 0) return null;
    return files[0];
  }

  getDownloadStream(filename: string) {
    this.ensureBucket();
    return this.bucket.openDownloadStreamByName(filename);
  }

  getDownloadStreamById(id: string) {
    this.ensureBucket();
    return this.bucket.openDownloadStream(new ObjectId(id));
  }

  async deleteFile(fileId: ObjectId) {
    this.ensureBucket();
    return this.bucket.delete(fileId);
  }
}
