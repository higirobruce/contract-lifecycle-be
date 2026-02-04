import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AppLoggerService } from '../logger/logger.service';

@Injectable()
export class BasicAuthGuard implements CanActivate {
  constructor(private logger: AppLoggerService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    const auth = {
      login: 'c0NTRaktApp2023',
      password: '50d0cd02-d20c-11ed-afa1-0242ac120002',
    };

    const b64auth =
      (request.headers.authorization || '').split(' ')[1] || '';
    const [login, password] = Buffer.from(b64auth, 'base64')
      .toString()
      .split(':');

    if (
      login &&
      password &&
      login === auth.login &&
      password === auth.password
    ) {
      return true;
    }

    this.logger.log({
      level: 'error',
      message: 'Unauthorized API access was declined.',
      payload: request.baseUrl,
    });

    response.set('WWW-Authenticate', 'Basic realm="401"');
    throw new UnauthorizedException('Authentication required.');
  }
}
