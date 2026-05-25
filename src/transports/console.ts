import { LogEntry, LogLevel } from '../types.js';
import { BaseTransport } from './base.js';

export class ConsoleTransport extends BaseTransport {
  protected write(entry: LogEntry): void {
    switch (entry.level) {
      case LogLevel.ERROR:
        console.error(this.formatter.format(entry));
        return;
      case LogLevel.WARNING:
        console.warn(this.formatter.format(entry));
        return;
      case LogLevel.INFO:
        console.info(this.formatter.format(entry));
        return;
      default:
        console.log(this.formatter.format(entry));
    }
  }
}
