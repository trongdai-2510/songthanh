import { Module } from '@nestjs/common';

import { ProductGroupModule } from '../product-group/product-group.module';
import { ProjectController } from './project.controller';
import { ProjectRepository } from './project.repository';
import { ProjectService } from './project.service';

@Module({
  imports: [ProductGroupModule],
  controllers: [ProjectController],
  providers: [ProjectRepository, ProjectService],
  exports: [ProjectService, ProjectRepository]
})
export class ProjectModule {}
