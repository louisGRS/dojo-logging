import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { LogEvent } from '../types/event.type';

@Injectable()
export class EventMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Empty implementation - to be implemented
    next();
  }
}

