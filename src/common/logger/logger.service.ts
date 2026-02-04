import { Injectable } from '@nestjs/common';
import * as winston from 'winston';

@Injectable()
export class AppLoggerService {
  private logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.prettyPrint(),
      ),
      defaultMeta: { service: 'contract-service' },
      transports: [
        new winston.transports.File({
          filename: './logs/error.log',
          level: 'error',
        }),
        new winston.transports.File({ filename: './logs/combined.log' }),
      ],
    });
  }

  log(meta: { level: string; message: string; payload?: any }) {
    this.logger.log(meta);
  }

  error(message: string, payload?: any) {
    this.logger.error(message, { payload });
  }

  info(message: string, payload?: any) {
    this.logger.info(message, { payload });
  }
}
