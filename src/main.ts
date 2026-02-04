import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const port = process.env.CONTRACT_APP_PORT || 9999;
  await app.listen(port);
  console.log(`App running on port ${port}`);
}
bootstrap();
