import { Module } from '@nestjs/common';

import { PageContentController } from './page-content.controller';
import { PageContentRepository } from './page-content.repository';
import { PageContentService } from './page-content.service';

@Module({
  controllers: [PageContentController],
  providers: [PageContentRepository, PageContentService],
  exports: [PageContentService, PageContentRepository]
})
export class PageContentModule {}
