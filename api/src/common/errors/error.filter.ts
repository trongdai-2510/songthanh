import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import type { Response } from 'express';

import { AppError } from './app-error';
import { ErrorCodes } from './error-codes';
import type { ApiErrorResponse } from '../response/response.types';

@Catch()
export class ApiErrorFilter implements ExceptionFilter {
  constructor(private readonly nodeEnv: string) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const normalized = this.normalizeException(exception);

    response.status(normalized.statusCode).json({
      ok: false,
      error: {
        code: normalized.code,
        message: normalized.message,
        details: normalized.details
      }
    } satisfies ApiErrorResponse);
  }

  private normalizeException(exception: unknown): {
    statusCode: number;
    code: string;
    message: string;
    details: Record<string, unknown> | null;
  } {
    if (exception instanceof AppError) {
      return {
        statusCode: exception.statusCode,
        code: exception.code,
        message: exception.message,
        details: exception.details
      };
    }

    if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();
      const payload = exception.getResponse();
      const message =
        typeof payload === 'object' && payload !== null && 'message' in payload
          ? this.extractMessage((payload as { message: unknown }).message)
          : exception.message;

      return {
        statusCode,
        code: this.codeFromStatus(statusCode),
        message,
        details: this.detailsFromPayload(payload)
      };
    }

    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      code: ErrorCodes.INTERNAL_SERVER_ERROR,
      message: 'Unexpected server error',
      details:
        this.nodeEnv === 'production'
          ? null
          : {
              cause:
                exception instanceof Error ? exception.message : String(exception)
            }
    };
  }

  private extractMessage(message: unknown): string {
    if (Array.isArray(message)) {
      return message.join('; ');
    }

    if (typeof message === 'string' && message.trim() !== '') {
      return message;
    }

    return 'Request failed';
  }

  private detailsFromPayload(payload: unknown): Record<string, unknown> | null {
    if (typeof payload === 'object' && payload !== null) {
      return payload as Record<string, unknown>;
    }

    return null;
  }

  private codeFromStatus(statusCode: number): string {
    switch (statusCode) {
      case HttpStatus.BAD_REQUEST:
        return ErrorCodes.BAD_REQUEST;
      case HttpStatus.UNAUTHORIZED:
        return ErrorCodes.UNAUTHORIZED;
      case HttpStatus.FORBIDDEN:
        return ErrorCodes.FORBIDDEN;
      case HttpStatus.NOT_FOUND:
        return ErrorCodes.NOT_FOUND;
      default:
        return ErrorCodes.INTERNAL_SERVER_ERROR;
    }
  }
}
