import { Injectable } from '@nestjs/common';
import type { Knex } from 'knex';

import { KnexService } from '../../db/knex.service';
import { AUDIT_LOG_TABLE, type AuditLogAction, type AuditLogDetail, type AuditLogListItem } from './audit-log.types';

interface ListFilters {
  q: string | null;
  actor_id: number | null;
  action: AuditLogAction | null;
  entity_type: string | null;
  entity_id: string | null;
  created_from: Date | null;
  created_to: Date | null;
}

@Injectable()
export class AuditLogRepository {
  constructor(private readonly knexService: KnexService) {}

  async list(params: { filters: ListFilters; limit: number; offset: number }): Promise<{ items: AuditLogListItem[]; total: number }> {
    const alias = 'audit_log_record';
    const baseQuery = this.applyListFilters(this.knexService.db({ [alias]: AUDIT_LOG_TABLE }), alias, params.filters);
    const total = await this.countDistinct(baseQuery, `${alias}.id`);
    const items = (await baseQuery
      .clone()
      .select(`${alias}.id`, `${alias}.entity_type`, `${alias}.entity_id`, `${alias}.actor_id`, `${alias}.action`, `${alias}.created_at`)
      .orderBy(`${alias}.created_at`, 'desc')
      .offset(params.offset)
      .limit(params.limit)) as AuditLogListItem[];
    return { items, total };
  }

  async findById(id: string): Promise<AuditLogDetail | null> {
    const row = await this.knexService.db({ audit_log_record: AUDIT_LOG_TABLE })
      .where({ id })
      .whereNull('deleted_at')
      .first(
        'id',
        'entity_type',
        'entity_id',
        'actor_id',
        'action',
        'old_value',
        'new_value',
        'changed_fields',
        this.knexService.db.raw('ip_address::text AS ip_address'),
        'user_agent',
        'created_at'
      );
    return (row as AuditLogDetail | undefined) ?? null;
  }

  private applyListFilters(query: Knex.QueryBuilder, alias: string, filters: ListFilters): Knex.QueryBuilder {
    query.whereNull(`${alias}.deleted_at`);
    if (filters.actor_id !== null) query.where(`${alias}.actor_id`, filters.actor_id);
    if (filters.action !== null) query.where(`${alias}.action`, filters.action);
    if (filters.entity_type !== null) query.where(`${alias}.entity_type`, filters.entity_type);
    if (filters.entity_id !== null) query.where(`${alias}.entity_id`, filters.entity_id);
    if (filters.created_from) query.where(`${alias}.created_at`, '>=', filters.created_from);
    if (filters.created_to) query.where(`${alias}.created_at`, '<=', filters.created_to);
    if (filters.q) {
      const searchPattern = `%${filters.q}%`;
      query.andWhere((builder) => {
        builder.whereRaw('?? ILIKE ?', [`${alias}.entity_type`, searchPattern]).orWhereRaw('?? ILIKE ?', [`${alias}.entity_id`, searchPattern]).orWhereRaw('?? ILIKE ?', [`${alias}.action`, searchPattern]);
      });
    }
    return query;
  }

  private async countDistinct(query: Knex.QueryBuilder, column: string): Promise<number> {
    const row = (await query.clone().countDistinct({ total: column }).first()) as { total?: string | number } | undefined;
    return Number(row?.total ?? 0);
  }
}
