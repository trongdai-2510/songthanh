import { HttpStatus, Injectable } from '@nestjs/common';

import { AppError } from '../../common/errors/app-error';
import { ErrorCodes } from '../../common/errors/error-codes';
import { createPaginationMeta, getPaginationParams } from '../../common/pagination/pagination';
import { QuoteAssigneeDto, QuoteInternalNoteDto, QuoteListQueryDto, QuoteStatusDto } from './quote.dto';
import {
  assertDateRange,
  assertUuid,
  normalizeDeletedScope,
  normalizeMutationStatus,
  normalizeNoteText,
  normalizeNullableAssignee,
  normalizeOptionalAssignee,
  normalizeOptionalDate,
  normalizeOptionalSearch,
  normalizeOptionalUuid,
  normalizeStatusFilter
} from './quote.guardrails';
import { QuoteRepository } from './quote.repository';
import type { QuoteDetailRecord } from './quote.types';

@Injectable()
export class QuoteService {
  constructor(private readonly quoteRepository: QuoteRepository) {}

  async listQuotes(query: QuoteListQueryDto) {
    const pagination = getPaginationParams(query);
    const createdFrom = normalizeOptionalDate('created_from', query.created_from);
    const createdTo = normalizeOptionalDate('created_to', query.created_to);
    assertDateRange(createdFrom, createdTo);
    const filters = {
      q: normalizeOptionalSearch(query.q),
      status: normalizeStatusFilter(query.status),
      assigned_to: normalizeOptionalAssignee(query.assigned_to),
      product_group_id: normalizeOptionalUuid('product_group_id', query.product_group_id),
      product_variant_id: normalizeOptionalUuid('product_variant_id', query.product_variant_id),
      created_from: createdFrom,
      created_to: createdTo,
      deleted_scope: normalizeDeletedScope(query.deleted_scope)
    };
    const result = await this.quoteRepository.list({
      filters,
      limit: pagination.limit,
      offset: pagination.offset
    });

    return {
      items: result.items,
      assignee_options: await this.quoteRepository.listAssigneeOptions(),
      pagination: createPaginationMeta({ page: pagination.page, pageSize: pagination.pageSize, total: result.total }),
      filters: {
        q: filters.q,
        status: filters.status,
        assigned_to: filters.assigned_to,
        product_group_id: filters.product_group_id,
        product_variant_id: filters.product_variant_id,
        created_from: filters.created_from ? filters.created_from.toISOString() : null,
        created_to: filters.created_to ? filters.created_to.toISOString() : null,
        deleted_scope: filters.deleted_scope
      }
    };
  }

  async getQuoteDetail(quoteId: string) {
    const id = assertUuid('quote_id', quoteId);
    const quote = await this.quoteRepository.findById(id);
    if (!quote) throw this.notFound('Quote request was not found.');
    return this.buildDetail(quote);
  }

  async updateStatus(quoteId: string, input: QuoteStatusDto) {
    const id = assertUuid('quote_id', quoteId);
    const quote = await this.assertProcessable(id);
    const status = normalizeMutationStatus(input.status);
    await this.quoteRepository.updateStatus(quote.id, status);
    return this.getQuoteDetail(quote.id);
  }

  async updateAssignee(quoteId: string, input: QuoteAssigneeDto) {
    const id = assertUuid('quote_id', quoteId);
    const quote = await this.assertProcessable(id);
    const assignedTo = normalizeNullableAssignee(input.assigned_to);
    await this.quoteRepository.updateAssignee(quote.id, assignedTo);
    return this.getQuoteDetail(quote.id);
  }

  async archiveQuote(quoteId: string) {
    const id = assertUuid('quote_id', quoteId);
    const quote = await this.quoteRepository.findById(id);
    if (!quote) throw this.notFound('Quote request was not found.');
    if (quote.deleted_at) throw this.conflict('Quote request is already archived.');
    await this.quoteRepository.archive(id);
    const updated = await this.quoteRepository.findById(id);
    return this.buildDetail(updated!);
  }

  async createInternalNote(quoteId: string, input: QuoteInternalNoteDto) {
    const id = assertUuid('quote_id', quoteId);
    const quote = await this.assertProcessable(id);
    const noteText = normalizeNoteText(input.note_text ?? input.note);
    await this.quoteRepository.createInternalNote(quote.id, noteText, null);
    return this.getQuoteDetail(quote.id);
  }

  private async buildDetail(quote: QuoteDetailRecord) {
    return {
      quote,
      items: await this.quoteRepository.listItems(quote.id),
      internal_notes: await this.quoteRepository.listInternalNotes(quote.id),
      assignee_options: await this.quoteRepository.listAssigneeOptions()
    };
  }

  private async assertProcessable(id: string): Promise<QuoteDetailRecord> {
    const quote = await this.quoteRepository.findById(id);
    if (!quote) throw this.notFound('Quote request was not found.');
    if (quote.deleted_at) throw this.conflict('Quote request is archived and cannot be processed.');
    return quote;
  }

  private notFound(message: string): AppError {
    return new AppError({ code: ErrorCodes.NOT_FOUND, message, statusCode: HttpStatus.NOT_FOUND });
  }

  private conflict(message: string): AppError {
    return new AppError({ code: 'QUOTE_CONFLICT', message, statusCode: HttpStatus.CONFLICT });
  }
}
