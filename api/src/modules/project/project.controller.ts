import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from '@nestjs/common';

import { AuthGuard } from '../../common/auth/auth.guard';
import { RequirePermissions } from '../../common/permissions/permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import {
  CreateProjectDto,
  ProjectGalleryAttachDto,
  ProjectGalleryListQueryDto,
  ProjectGalleryReorderDto,
  ProjectGalleryUpdateDto,
  ProjectListQueryDto,
  ProjectProductGroupDto,
  UpdateProjectDto
} from './project.dto';
import { ProjectService } from './project.service';

@Controller('song-thanh/projects')
@UseGuards(AuthGuard, PermissionGuard)
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Get()
  @RequirePermissions('project.read')
  listProjects(@Query() query: ProjectListQueryDto) {
    return this.projectService.listProjects(query);
  }

  @Post()
  @RequirePermissions('project.create')
  createProject(@Body() body: CreateProjectDto) {
    return this.projectService.createProject(body);
  }

  @Get(':id')
  @RequirePermissions('project.read')
  getProjectDetail(@Param('id') id: string) {
    return this.projectService.getProjectDetail(id);
  }

  @Get(':id/gallery')
  @RequirePermissions('project_gallery.read')
  listProjectGallery(@Param('id') id: string, @Query() query: ProjectGalleryListQueryDto) {
    return this.projectService.listProjectGallery(id, query);
  }

  @Put(':id')
  @RequirePermissions('project.update')
  updateProject(@Param('id') id: string, @Body() body: UpdateProjectDto) {
    return this.projectService.updateProject(id, body);
  }

  @Post(':id/archive')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project.archive')
  archiveProject(@Param('id') id: string) {
    return this.projectService.archiveProject(id);
  }

  @Post(':id/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project.restore')
  restoreProject(@Param('id') id: string) {
    return this.projectService.restoreProject(id);
  }

  @Post(':id/gallery')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project_gallery.create')
  attachGalleryImage(@Param('id') id: string, @Body() body: ProjectGalleryAttachDto) {
    return this.projectService.attachGalleryImage(id, body);
  }

  @Put(':id/gallery/:galleryId')
  @RequirePermissions('project_gallery.update')
  updateGalleryImage(
    @Param('id') id: string,
    @Param('galleryId') galleryId: string,
    @Body() body: ProjectGalleryUpdateDto
  ) {
    return this.projectService.updateGalleryImage(id, galleryId, body);
  }

  @Delete(':id/gallery/:galleryId')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project_gallery.archive')
  archiveGalleryImage(@Param('id') id: string, @Param('galleryId') galleryId: string) {
    return this.projectService.archiveGalleryImage(id, galleryId);
  }

  @Post(':id/gallery/reorder')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project_gallery.update')
  reorderGalleryImages(@Param('id') id: string, @Body() body: ProjectGalleryReorderDto) {
    return this.projectService.reorderGalleryImages(id, body);
  }

  @Post(':id/gallery/:galleryId/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project_gallery.restore')
  restoreGalleryImage(@Param('id') id: string, @Param('galleryId') galleryId: string) {
    return this.projectService.restoreGalleryImage(id, galleryId);
  }

  @Post(':id/product-groups')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project_product_group.update')
  attachProductGroup(@Param('id') id: string, @Body() body: ProjectProductGroupDto) {
    return this.projectService.attachProductGroup(id, body.product_group_id);
  }

  @Delete(':id/product-groups/:productGroupId')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project_product_group.update')
  detachProductGroup(@Param('id') id: string, @Param('productGroupId') productGroupId: string) {
    return this.projectService.detachProductGroup(id, productGroupId);
  }

  @Post(':id/product-groups/:productGroupId/restore')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('project_product_group.update')
  restoreProductGroup(@Param('id') id: string, @Param('productGroupId') productGroupId: string) {
    return this.projectService.restoreProductGroup(id, productGroupId);
  }
}
