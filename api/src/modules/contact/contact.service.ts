import { HttpStatus, Injectable } from '@nestjs/common';

import { AppError } from '../../common/errors/app-error';
import { ErrorCodes } from '../../common/errors/error-codes';
import { createPaginationMeta, getPaginationParams } from '../../common/pagination/pagination';
import { ContactAssigneeDto, ContactInternalNoteDto, ContactListQueryDto, ContactStatusDto } from './contact.dto';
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
  normalizeStatusFilter
} from './contact.guardrails';
import { ContactRepository } from './contact.repository';
import type { ContactDetailRecord } from './contact.types';

@Injectable()
export class ContactService {
  constructor(private readonly contactRepository: ContactRepository) {}

  async listContacts(query: ContactListQueryDto) {
    const pagination = getPaginationParams(query);
    const createdFrom = normalizeOptionalDate('created_from', query.created_from);
    const createdTo = normalizeOptionalDate('created_to', query.created_to);
    assertDateRange(createdFrom, createdTo);
    const filters = {
      q: normalizeOptionalSearch(query.q),
      status: normalizeStatusFilter(query.status),
      assigned_to: normalizeOptionalAssignee(query.assigned_to),
      created_from: createdFrom,
      created_to: createdTo,
      deleted_scope: normalizeDeletedScope(query.deleted_scope)
    };
    const result = await this.contactRepository.list({
      filters,
      limit: pagination.limit,
      offset: pagination.offset
    });

    return {
      items: result.items,
      assignee_options: await this.contactRepository.listAssigneeOptions(),
      pagination: createPaginationMeta({ page: pagination.page, pageSize: pagination.pageSize, total: result.total }),
      filters: {
        q: filters.q,
        status: filters.status,
        assigned_to: filters.assigned_to,
        created_from: filters.created_from ? filters.created_from.toISOString() : null,
        created_to: filters.created_to ? filters.created_to.toISOString() : null,
        deleted_scope: filters.deleted_scope
      }
    };
  }

  async getContactDetail(contactId: string) {
    const id = assertUuid('contact_id', contactId);
    const contact = await this.contactRepository.findById(id);
    if (!contact) throw this.notFound('Contact request was not found.');
    return this.buildDetail(contact);
  }

  async updateStatus(contactId: string, input: ContactStatusDto) {
    const id = assertUuid('contact_id', contactId);
    const contact = await this.assertProcessable(id);
    const status = normalizeMutationStatus(input.status);
    await this.contactRepository.updateStatus(contact.id, status);
    return this.getContactDetail(contact.id);
  }

  async updateAssignee(contactId: string, input: ContactAssigneeDto) {
    const id = assertUuid('contact_id', contactId);
    const contact = await this.assertProcessable(id);
    const assignedTo = normalizeNullableAssignee(input.assigned_to);
    await this.contactRepository.updateAssignee(contact.id, assignedTo);
    return this.getContactDetail(contact.id);
  }

  async createInternalNote(contactId: string, input: ContactInternalNoteDto) {
    const id = assertUuid('contact_id', contactId);
    const contact = await this.assertProcessable(id);
    const noteText = normalizeNoteText(input.note_text ?? input.note);
    await this.contactRepository.createInternalNote(contact.id, noteText, null);
    return this.getContactDetail(contact.id);
  }

  private async buildDetail(contact: ContactDetailRecord) {
    return {
      contact,
      internal_notes: await this.contactRepository.listInternalNotes(contact.id),
      assignee_options: await this.contactRepository.listAssigneeOptions()
    };
  }

  private async assertProcessable(id: string): Promise<ContactDetailRecord> {
    const contact = await this.contactRepository.findById(id);
    if (!contact) throw this.notFound('Contact request was not found.');
    if (contact.deleted_at) throw this.conflict('Contact request is archived and cannot be processed.');
    return contact;
  }

  private notFound(message: string): AppError {
    return new AppError({ code: ErrorCodes.NOT_FOUND, message, statusCode: HttpStatus.NOT_FOUND });
  }

  private conflict(message: string): AppError {
    return new AppError({ code: 'CONTACT_CONFLICT', message, statusCode: HttpStatus.CONFLICT });
  }
}
