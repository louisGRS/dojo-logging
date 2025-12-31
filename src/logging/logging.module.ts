import { Module } from '@nestjs/common';
import { EventMiddleware } from './middleware/event.middleware';
import { EventLoggingInterceptor } from './interceptors/event-logging.interceptor';

@Module({
  providers: [EventMiddleware, EventLoggingInterceptor],
  exports: [EventMiddleware, EventLoggingInterceptor],
})
export class LoggingModule {}

