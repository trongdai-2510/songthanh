import { Module } from '@nestjs/common';

import { ImportConflictController, ImportWorkspaceController } from './import-workspace.controller';
import { ImportWorkspaceRepository } from './import-workspace.repository';
import { ImportWorkspaceService } from './import-workspace.service';

@Module({
  controllers: [ImportWorkspaceController, ImportConflictController],
  providers: [ImportWorkspaceRepository, ImportWorkspaceService],
  exports: [ImportWorkspaceRepository, ImportWorkspaceService]
})
export class ImportWorkspaceModule {}
