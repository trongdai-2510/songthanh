import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from '@nestjs/common';

import { AuthGuard } from '../../common/auth/auth.guard';
import { RequirePermissions } from '../../common/permissions/permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { CreatePageContentDto, PageContentListQueryDto, UpdatePageContentDto } from './page-content.dto';
import { PageContentService } from './page-content.service';

@Controller('song-thanh/page-contents')
@UseGuards(AuthGuard, PermissionGuard)
export class PageContentController {
  constructor(private readonly pageContentService: PageContentService) {}

  @Get()
  @RequirePermissions('page_content.read')
  listPageContents(@Query() query: PageContentListQueryDto) {
    return this.pageContentService.listPageContents(query);
  }

  @Post()
  @RequirePermissions('page_content.create')
  createPageContent(@Body() body: CreatePageContentDto) {
    return this.pageContentService.createPageContent(body);
  }

  @Get(':id')
  @RequirePermissions('page_content.read')
  getPageContentDetail(@Param('id') id: string) {
    return this.pageContentService.getPageContentDetail(id);
  }

  @Put(':id')
  @RequirePermissions('page_content.update')
  updatePageContent(@Param('id') id: string, @Body() body: UpdatePageContentDto) {
    return this.pageContentService.updatePageContent(id, body);
  }

  @Post(':id/archive')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('page_content.archive')
  archivePageContent(@Param('id') id: string) {
    return this.pageContentService.archivePageContent(id);
  }

  @Post(':id/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('page_content.restore')
  restorePageContent(@Param('id') id: string) {
    return this.pageContentService.restorePageContent(id);
  }
}
