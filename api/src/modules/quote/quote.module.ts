import { Module } from '@nestjs/common';

import { QuoteController } from './quote.controller';
import { QuoteRepository } from './quote.repository';
import { QuoteService } from './quote.service';

@Module({
  controllers: [QuoteController],
  providers: [QuoteRepository, QuoteService],
  exports: [QuoteService, QuoteRepository]
})
export class QuoteModule {}
