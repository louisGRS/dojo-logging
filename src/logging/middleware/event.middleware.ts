import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import { LogEvent } from '../types/event.type';
import { eventContext } from '../context/event-context';

@Injectable()
export class EventMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const event: LogEvent = {
      requestId: randomUUID(),
      startedAt: new Date(),
      method: req.method,
      path: req.path,
    };

    eventContext.run(event, () => {
      next();
    });
  }
}
