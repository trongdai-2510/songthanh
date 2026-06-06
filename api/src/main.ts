import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { getEnv } from './config/env';
import { KnexService } from './db/knex.service';
import { ApiErrorFilter } from './common/errors/error.filter';
import { ApiResponseInterceptor } from './common/response/response.interceptor';
import { createValidationPipe } from './common/validation/validation';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const env = getEnv();

  app.enableCors({
    origin: env.corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  });

  app.useGlobalPipes(createValidationPipe());
  app.useGlobalFilters(new ApiErrorFilter(env.nodeEnv));
  app.useGlobalInterceptors(new ApiResponseInterceptor());

  if (process.argv.includes('--db-check')) {
    const knexService = app.get(KnexService);
    await knexService.checkConnection();
    await app.close();
    return;
  }

  await app.listen(env.port);
}

void bootstrap();
