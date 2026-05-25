import { LogEntry, LogLevel, LogLevelPriority, LogFormatter } from '../types.js';

export class DefaultSimpleFormatter implements LogFormatter {
  public format(entry: LogEntry): string {
    const context = entry.context && Object.keys(entry.context).length
      ? ` | Context: ${JSON.stringify(entry.context)}`
      : '';
    return `[${entry.timestamp.toISOString()}] [${entry.level.toUpperCase()}] ${entry.message}${context}`;
  }
}

export interface TransportOptions {
  level?: LogLevel;
  formatter?: LogFormatter;
}

export abstract class BaseTransport {
  protected level = LogLevel.VERBOSE;
  protected formatter: LogFormatter = new DefaultSimpleFormatter();

  constructor({ level, formatter }: TransportOptions = {}) {
    this.level = level ?? this.level;
    this.formatter = formatter ?? this.formatter;
  }

  public log(entry: LogEntry): void {
    if (LogLevelPriority[entry.level] >= LogLevelPriority[this.level]) {
      this.write(entry);
    }
  }

  protected abstract write(entry: LogEntry): void;
}
