import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Logger } from 'nestjs-pino';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { eventContext } from '../context/event-context';
import { LogEvent } from '../types/event.type';

@Injectable()
export class EventLoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: Logger) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const event = eventContext.getStore();

    if (!event) {
      return next.handle();
    }

    return next.handle().pipe(
      tap({
        next: () => {
          event.completedAt = new Date();
          if (event.startedAt) {
            event.duration = event.completedAt.getTime() - event.startedAt.getTime();
          }
          this.logInfoEvent(event);
        },
        error: (error) => {
          event.completedAt = new Date();
          if (event.startedAt) {
            event.duration = event.completedAt.getTime() - event.startedAt.getTime();
          }
          this.logErrorEvent(event);
        },
      }),
    );
  }

  private logInfoEvent(event: LogEvent): void {
    const serializedEvent = this.serializeEvent(event);
    this.logger.log(serializedEvent, 'Request processed successfully');
  }

  private logErrorEvent(event: LogEvent): void {
    const serializedEvent = this.serializeEvent(event);
    this.logger.error(serializedEvent, 'Request processing failed');
  }

  private serializeEvent(event: LogEvent): Record<string, any> {
    const serialized: Record<string, any> = {};

    for (const [key, value] of Object.entries(event)) {
      if (value !== undefined) {
        if (value instanceof Date) {
          serialized[key] = value.toISOString();
        } else {
          serialized[key] = value;
        }
      }
    }

    return serialized;
  }
}
