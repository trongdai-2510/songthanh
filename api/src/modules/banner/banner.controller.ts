import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from '@nestjs/common';

import { AuthGuard } from '../../common/auth/auth.guard';
import { RequirePermissions } from '../../common/permissions/permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { BannerListQueryDto, CreateBannerDto, UpdateBannerDto } from './banner.dto';
import { BannerService } from './banner.service';

@Controller('song-thanh/banners')
@UseGuards(AuthGuard, PermissionGuard)
export class BannerController {
  constructor(private readonly bannerService: BannerService) {}

  @Get()
  @RequirePermissions('banner.read')
  listBanners(@Query() query: BannerListQueryDto) {
    return this.bannerService.listBanners(query);
  }

  @Post()
  @RequirePermissions('banner.create')
  createBanner(@Body() body: CreateBannerDto) {
    return this.bannerService.createBanner(body);
  }

  @Get(':id')
  @RequirePermissions('banner.read')
  getBannerDetail(@Param('id') id: string) {
    return this.bannerService.getBannerDetail(id);
  }

  @Put(':id')
  @RequirePermissions('banner.update')
  updateBanner(@Param('id') id: string, @Body() body: UpdateBannerDto) {
    return this.bannerService.updateBanner(id, body);
  }

  @Post(':id/archive')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('banner.archive')
  archiveBanner(@Param('id') id: string) {
    return this.bannerService.archiveBanner(id);
  }

  @Post(':id/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('banner.restore')
  restoreBanner(@Param('id') id: string) {
    return this.bannerService.restoreBanner(id);
  }
}
