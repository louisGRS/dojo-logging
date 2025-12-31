import { AsyncLocalStorage } from 'async_hooks';
import { LogEvent } from '../types/event.type';

export const eventContext = new AsyncLocalStorage<LogEvent>();

