import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from '@nestjs/common';

import { AuthGuard } from '../../common/auth/auth.guard';
import { RequirePermissions } from '../../common/permissions/permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { CreateRedirectDto, RedirectListQueryDto, UpdateRedirectDto } from './redirect.dto';
import { RedirectService } from './redirect.service';

@Controller('song-thanh/redirects')
@UseGuards(AuthGuard, PermissionGuard)
export class RedirectController {
  constructor(private readonly redirectService: RedirectService) {}

  @Get()
  @RequirePermissions('redirect.read')
  listRedirects(@Query() query: RedirectListQueryDto) {
    return this.redirectService.listRedirects(query);
  }

  @Post()
  @RequirePermissions('redirect.create')
  createRedirect(@Body() body: CreateRedirectDto) {
    return this.redirectService.createRedirect(body);
  }

  @Get(':id')
  @RequirePermissions('redirect.read')
  getRedirectDetail(@Param('id') id: string) {
    return this.redirectService.getRedirectDetail(id);
  }

  @Put(':id')
  @RequirePermissions('redirect.update')
  updateRedirect(@Param('id') id: string, @Body() body: UpdateRedirectDto) {
    return this.redirectService.updateRedirect(id, body);
  }

  @Post(':id/archive')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('redirect.archive')
  archiveRedirect(@Param('id') id: string) {
    return this.redirectService.archiveRedirect(id);
  }

  @Post(':id/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('redirect.restore')
  restoreRedirect(@Param('id') id: string) {
    return this.redirectService.restoreRedirect(id);
  }
}
