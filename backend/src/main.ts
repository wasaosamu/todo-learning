import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe()); // DTO の検証を有効化
  app.enableCors(); // フロント（別ポート）からの fetch を許可
  await app.listen(3001, '0.0.0.0');
  console.log('API listening on 3001');
}
bootstrap();
