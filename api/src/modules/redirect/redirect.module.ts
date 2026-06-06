import { Module } from '@nestjs/common';

import { RedirectController } from './redirect.controller';
import { RedirectRepository } from './redirect.repository';
import { RedirectService } from './redirect.service';

@Module({
  controllers: [RedirectController],
  providers: [RedirectRepository, RedirectService],
  exports: [RedirectRepository, RedirectService]
})
export class RedirectModule {}
