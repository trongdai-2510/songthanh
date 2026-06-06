import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from '@nestjs/common';

import { AuthGuard } from '../../common/auth/auth.guard';
import { RequirePermissions } from '../../common/permissions/permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { CreateMenuDto, CreateMenuItemDto, MenuDetailQueryDto, MenuListQueryDto, ReorderMenuItemsDto, UpdateMenuDto, UpdateMenuItemDto } from './menu.dto';
import { MenuService } from './menu.service';

@Controller('song-thanh/menus')
@UseGuards(AuthGuard, PermissionGuard)
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Get()
  @RequirePermissions('menu.read')
  listMenus(@Query() query: MenuListQueryDto) {
    return this.menuService.listMenus(query);
  }

  @Post()
  @RequirePermissions('menu.create')
  createMenu(@Body() body: CreateMenuDto) {
    return this.menuService.createMenu(body);
  }

  @Get(':id')
  @RequirePermissions('menu.read')
  getMenuDetail(@Param('id') id: string, @Query() query: MenuDetailQueryDto) {
    return this.menuService.getMenuDetail(id, query);
  }

  @Put(':id')
  @RequirePermissions('menu.update')
  updateMenu(@Param('id') id: string, @Body() body: UpdateMenuDto) {
    return this.menuService.updateMenu(id, body);
  }

  @Post(':id/archive')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('menu.archive')
  archiveMenu(@Param('id') id: string) {
    return this.menuService.archiveMenu(id);
  }

  @Post(':id/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('menu.restore')
  restoreMenu(@Param('id') id: string) {
    return this.menuService.restoreMenu(id);
  }

  @Post(':id/items')
  @RequirePermissions('menu_item.create')
  createMenuItem(@Param('id') id: string, @Body() body: CreateMenuItemDto) {
    return this.menuService.createMenuItem(id, body);
  }

  @Post(':id/items/reorder')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('menu_item.reorder')
  reorderMenuItems(@Param('id') id: string, @Body() body: ReorderMenuItemsDto) {
    return this.menuService.reorderMenuItems(id, body);
  }
}

@Controller('song-thanh/menu-items')
@UseGuards(AuthGuard, PermissionGuard)
export class MenuItemController {
  constructor(private readonly menuService: MenuService) {}

  @Put(':itemId')
  @RequirePermissions('menu_item.update')
  updateMenuItem(@Param('itemId') itemId: string, @Body() body: UpdateMenuItemDto) {
    return this.menuService.updateMenuItem(itemId, body);
  }

  @Post(':itemId/archive')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('menu_item.archive')
  archiveMenuItem(@Param('itemId') itemId: string) {
    return this.menuService.archiveMenuItem(itemId);
  }

  @Post(':itemId/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('menu_item.restore')
  restoreMenuItem(@Param('itemId') itemId: string) {
    return this.menuService.restoreMenuItem(itemId);
  }
}
