import { LogEntry, LogFormatter } from '../types.js';

export class JSONFormatter implements LogFormatter {
  public format(entry: LogEntry): string {
    return JSON.stringify({
      timestamp: entry.timestamp.toISOString(),
      level: entry.level,
      message: entry.message,
      context: entry.context ?? {},
    });
  }
}
